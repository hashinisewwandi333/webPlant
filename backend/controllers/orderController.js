import dotenv from 'dotenv';
dotenv.config(); // ✅ .env variables load karanne me line eken

import { response } from "express";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe';

//global variables
const currency = 'lkr'
const deliveryCharge = 300


// Stripe key check
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is missing in .env file");
}

// Stripe gateway initialize
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// placing orders using COD method
const placeOrder = async (req, res) => {
    try {
        const { items, amount, address } = req.body;
        const userId = req.user.id;
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId, { cartData: {} })
        res.json({ success: true, message: "Orders Placed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// placing orders using Stripe method
const placeOrderStripe = async (req, res) => {
  try {
    const origin = process.env.FRONTEND_URL; // Must be defined in .env file with http://
    
    const { items, amount, address } = req.body;
    const userId = req.user.id;
    
    const currency = 'lkr';
    const deliveryCharge = 300;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "Stripe",
      payment: false,
      date: Date.now()
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    const line_items = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name
        },
        unit_amount: item.price * 100
      },
      quantity: item.quantity
    }));

    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: 'Delivery Charges'
        },
        unit_amount: deliveryCharge * 100
      },
      quantity: 1
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      locale: 'en',
    });

    res.json({ success: true, session_url: session.url });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}


    
  

// all orders data for admin panel 
const allOrders = async (req, res) => {
     try {
     const orders = await orderModel.find({})
     res.json({ success: true, orders })
 } catch (error) {
     console.log(error);
     res.json({ success: false, message: error.message })
 }
}

// all orders data for frontend 
const userOrders = async (req, res) => {
  try {
    const userId = req.user.id; // <-- set by middleware
    const orders = await orderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}


// update order status from admin panel
const updateStatus = async (req, res) => {
     try {
     const { orderId, status } = req.body
     await orderModel.findByIdAndUpdate(orderId, { status })
     res.json({ success: true, message: 'Status Updated' })
 } catch (error) {
     console.log(error);
     res.json({ success: false, message: error.message })
 }
}

// ✅ ADD THIS: verifyStripe function
const verifyStripe = async (req,res) => {
        const { orderId, success, userId } = req.body
        try {
            if (success === "true") {
                await orderModel.findByIdAndUpdate(orderId, {payment:true});
                await userModel.findByIdAndUpdate(userId,{cartData: {}})
                res.json({success: true});
            }else{
                await orderModel.findByIdAndDelete(orderId)
                res.json({success: false});
            }
        } catch (error) {
            console.log(error);
        res.json({ success: false, message: error.message })
        }
    }

// EXPORT all functions including verifyStripe
export {
    placeOrder,
    placeOrderStripe,
    allOrders,
    userOrders,
    updateStatus,
    verifyStripe // ✅ This is the fix
}
