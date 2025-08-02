import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
  const subtotal = getCartAmount();
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee;

  return (
    <div className="w-full bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">🧾 Cart Totals</h2>

      <div className="space-y-3 text-sm text-gray-700">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{currency}{subtotal}.00</span>
        </div>
        <hr />
        <div className="flex justify-between">
          <span>Shipping Fee</span>
          <span>{currency}{delivery_fee}.00</span>
        </div>
        <hr />
        <div className="flex justify-between text-base font-semibold text-gray-900 pt-2">
          <span>Total</span>
          <span>{currency}{total}.00</span>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
