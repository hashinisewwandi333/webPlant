import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {

const { products } = useContext(ShopContext);
const [LatestProducts,setLatestProducts] = useState([]);

useEffect(()=>{

  const requestOptions = {
  method: "GET",
  redirect: "follow"
};

fetch("http://localhost:4000/api/product/list", requestOptions)
  .then((response) => response.text())
  .then((result) => {
    // setLatestProducts(result.products)
  })
  .catch((error) => console.error(error));
    setLatestProducts(products.slice(0,10));
},[products])


  

  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'GREEN'}  text2= {'ARRIVALS'}/>
        <p className="w-11/12 sm:w-4/5 md:w-3/4 mx-auto text-sm sm:text-base md:text-lg text-amber-800 leading-relaxed text-center">
  Discover our latest collection of vibrant plants and blooming beauties — perfect to brighten up any space and bring nature closer to you!
</p>


      </div> 
      {/* Rendering products */}
      <div className=' grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-7 gap-y-6'>
        {
          LatestProducts.map((items,index)=>(
            <ProductItem key={index} id={items._id} image={items.images} name={items.name} price={items.price} range={items.range}/>
          ))
        }

      </div>
    </div>
  )
}

export default LatestCollection
