import React, { useEffect, useState, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    if (products && products.length > 0) {
      // FIX: 'bestseller' instead of 'BestSeller'
      const bestProducts = products.filter((item) => item.bestseller === true);

      setBestSeller(bestProducts.slice(0, 5));
    }
  }, [products]);

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <div className="inline-flex items-center gap-3 mb-4">
          <h2 className="text-lg sm:text-xl text-green-700 font-semibold">BEST SALE</h2>
          <div className="flex-1 h-[1.5px] sm:h-[2px] bg-green-700 rounded-md w-10 sm:w-16"></div>
        </div>
      </div>

      {bestSeller.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
          {bestSeller.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              name={item.name}
              image={item.images}
              price={item.price}
              range={item.range}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Best seller products not found.</p>
      )}
    </div>
  );
};

export default BestSeller;
