import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { AiOutlineDelete } from "react-icons/ai";
import CartTotal from '../components/CartTotal';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItems]);

  return (
    <div className="border-t pt-14 px-4 sm:px-8 md:px-16 lg:px-32 bg-white min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">🛒 Your Cart</h2>

      {cartData.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-6 mb-12">
            {cartData.map((item, index) => {
              const productData = products.find((product) => product._id === item._id);
              if (!productData) return null;

              return (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-6 gap-6"
                >
                  <div className="flex items-center gap-6 w-full sm:w-auto">
                    <img
                      src={
                        productData.images[0]?.startsWith('http')
                          ? productData.images[0]
                          : `http://localhost:4000/${productData.images[0]}`
                      }
                      alt={productData.name}
                      className="w-24 h-24 object-cover rounded-lg shadow-sm"
                    />

                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{productData.name}</h3>
                      <p className="text-sm text-gray-500">Material: {item.size}</p>
                      <p className="text-base text-gray-700 mt-1">
                        {currency}{productData.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      min={1}
                      defaultValue={item.quantity}
                      onChange={(e) =>
                        e.target.value === '' || e.target.value === '0'
                          ? null
                          : updateQuantity(item._id, item.size, Number(e.target.value))
                      }
                      className="w-20 text-center px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                      className="text-gray-400 hover:text-red-500 transition"
                    >
                      <AiOutlineDelete size={22} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Total Summary */}
          <div className="max-w-md mx-auto mt-10">
            <CartTotal />
            <div className='w-full text-end'>
              <button onClick={() => navigate("/placeOrder")} className='bg-blue-500 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 my-8'>
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
