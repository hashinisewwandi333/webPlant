
// src/pages/Order.jsx
import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { ShopContext } from '../context/ShopContext';

const Order = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {
    try {
      if (!token) return;
      const res = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );

      if (res.data.success) {
        const allItems = [];
        res.data.orders.forEach(order => {
          order.items.forEach(item => {
            item.status = order.status;
            item.payment = order.payment;
            item.paymentMethod = order.paymentMethod;
            item.date = order.date;
            item.quantity = item.quantity;
            allItems.push(item);
          });
        });
        setOrderData(allItems.reverse());
      }
    } catch (err) {
      console.error("Order fetch failed:", err);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="pt-10 px-4 lg:px-16 bg-gray-50 min-h-screen">
      <h3 className="text-3xl font-bold mb-10 text-center">My Orders</h3>
      {orderData.map((item, idx) => (
        <div key={idx} className="bg-white border rounded-xl p-6 shadow mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <img
              className="w-28 h-28 rounded object-cover"
              src={
                Array.isArray(item.images) && item.images.length
                  ? `${backendUrl}/${item.images[0]}`
                  : typeof item.images === 'string'
                  ? `${backendUrl}/${item.images}`
                  : '/no-image.png'
              }
              alt={item.name}
            />
            <div className="flex-1">
              <p className="text-xl font-semibold">{item.name}</p>
              <p>Price: {currency}{item.price}</p>
              <p>Qty: {item.quantity}</p>
              <p>Payment: {item.paymentMethod}</p>
              <p className="text-sm text-gray-500">Date: {new Date(item.date).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <p className="text-green-600 font-medium">{item.status}</p>
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded">
                Track Order
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Order;
