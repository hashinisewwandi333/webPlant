import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate hook
import { ShopContext } from '../context/ShopContext';

const RelatedProducts = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);
  const navigate = useNavigate();  // Initialize useNavigate hook

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.slice();

      // Filter products by category and subCategory
      productsCopy = productsCopy.filter(
        (item) => category === item.category && subCategory === item.subCategory
      );

      setRelated(productsCopy);
    }
  }, [products, category, subCategory]);

  // Function to handle image click and navigate to the product page
  const handleImageClick = (productId) => {
    navigate(`/product/${productId}`);  // Navigate to the product detail page
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {related.map((item) => (
        <div key={item._id} className="border p-4 rounded shadow hover:shadow-md transition">
          <img
            src={
  item.images && item.images.length > 0
    ? (item.images[0].startsWith('http') ? item.images[0] : `http://localhost:4000/${item.images[0]}`)
    : '/no-image.png'
}

            alt={item.name}
            className="w-full h-40 object-cover rounded mb-2 cursor-pointer hover:scale-105 duration-200"
            onClick={() => handleImageClick(item._id)}
          />

          <h4 className="font-semibold">{item.name}</h4>
          <p className="text-green-600 font-bold">{item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default RelatedProducts;
