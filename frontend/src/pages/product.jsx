import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { MdOutlineStarBorder } from "react-icons/md";
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [images, setImages] = useState('');
  const [size, setSize] = useState('');

  useEffect(() => {
    const data = products.find((item) => item._id === productId);
    if (data) {
      setProductData(data);
      if (data.images && data.images.length > 0) {
        const imgPath = data.images[0].startsWith('http')
          ? data.images[0]
          : `http://localhost:4000/${data.images[0]}`;
        setImages(imgPath);
      }
    }
  }, [productId, products]);

  return productData ? (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Image Section */}
        <div className="flex-1 flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto sm:w-[20%] w-full">
            {productData.images?.map((item,index) => {
              const fullImage = item.startsWith('http') ? item : `http://localhost:4000/${item}`;
              return (
                <img
                  key={item + index}
                  onClick={() => setImages(fullImage)}
                  src={fullImage}
                  className={`w-[24%] sm:w-full rounded border cursor-pointer hover:scale-105 duration-200 ${images === fullImage ? 'ring-2 ring-green-500' : ''}`}
                  alt={productData.name}
                />
              );
            })}

          </div>
          <div className="w-full sm:w-[80%]">
            {images && (
              <img src={images} alt={productData.name} className="w-full rounded-xl shadow-lg" />
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold text-gray-800">{productData.name}</h1>
          <div className="flex items-center gap-1 text-yellow-500">
            {[...Array(4)].map((_, i) => <MdOutlineStarBorder key={i} className="w-5 h-5" />)}
            <MdOutlineStarBorder className="w-5 h-5 text-gray-300" />
            <p className="pl-2 text-sm text-gray-600">(122 reviews)</p>
          </div>
          <p className="text-3xl font-semibold text-green-600">{currency} {productData.price}</p>
          <p className="text-gray-600 leading-relaxed">{productData.description}</p>

          {/* Sizes */}
          <div>
            <p className="font-medium mb-2">Select Pot Material</p>
            <div className="flex gap-2">
              {productData?.sizes?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`px-4 py-2 rounded border ${item === size ? 'bg-green-600 text-white' : 'bg-green-200 hover:bg-green-300'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => addToCart(productData._id, size)} className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Message & Info */}
      <div className="bg-gray-100 p-6 rounded-lg space-y-2">
        <p>📩 <strong>Just send a message</strong> to Buy or Order from the website</p>
        <p>Made in Sri Lanka</p>
        <p>🌿 High Quality Pots & Plants</p>
        <p>🏡 Modern Indoor Plants</p>
        <p>🔷 Attractive Geometric Designs</p>
      </div>

      {/* Description & Review */}
      <div className="border-t pt-6">
        <div className="flex gap-4 border-b">
          <button className="px-5 py-2 font-semibold border-b-2 border-green-600 text-green-700">Description</button>
          <button className="px-5 py-2 text-gray-600">Review (122)</button>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Quick growth and because of its good shape & enticing color. This has small yellow and golden leaves. It can be used in both indoor and outdoor, has great air-purifying capacity. This is an excellent choice for landscapes, screens, and hedges.</p>
        </div>
      </div>

      {/* Related products */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex-grow border-t border-gray-300"></div>
        <h1 className="px-4 text-2xl font-semibold text-center text-gray-600 uppercase tracking-wide">
          Related Products
        </h1>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      {productData.category && productData.subCategory && (
        <RelatedProducts
          category={productData.category}
          subCategory={productData.subCategory || ''}
        />
      )}
    </div>
  ) : (
    <div className="p-10 text-center text-gray-400">Loading product...</div>
  );
};

export default Product;
