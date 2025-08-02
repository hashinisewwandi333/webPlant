import React from 'react';
import { GrDeliver } from 'react-icons/gr';
import { MdOutlineCompost } from "react-icons/md";
import { MdHighQuality } from "react-icons/md";
const OurPolicy = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 py-20 px-4 text-center text-gray-700">
      <div>
      <GrDeliver className="text-4xl text-black w-12 m-auto mb-5" />
          <p className='font-semibold'>Get Free Delivery on all orders</p>
          <p className=' text-gray-600'>over Rs. 10,000!</p>
      </div>
      <div>
      < MdOutlineCompost className="text-4xl text-black w-12 m-auto mb-5 " />
          <p className='font-semibold'>Eco Friendly</p>
          <p className=' text-gray-600'>Let’s make a greener world!</p>
      </div>
      <div>
      < MdHighQuality  className="text-4xl text-black w-12 m-auto mb-5 " />
          <p className='font-semibold'>High Quality Products</p>
          <p className=' text-gray-600'>100% customer satisfaction!</p>
      </div>
    </div>
    
    
  );
};

export default OurPolicy;
