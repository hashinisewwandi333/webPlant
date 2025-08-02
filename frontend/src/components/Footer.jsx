import React from 'react'
import { FaSunPlantWilt } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
          <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <div>
    {/* Icon + Title inline */}
              <div className="flex items-center gap-3 mb-4">
                 <FaSunPlantWilt className="text-4xl text-black" />
                 <span className="font-bold text-3xl text-green-600">Plant Gallery</span>
              </div>

    {/* Description */}
                  <p className='w-full md:w-2/3 text-gray-600'>
      We bring the beauty of nature to your home and office with our wide selection of indoor and outdoor plants, paired with unique pots and holders designed for any space. Plus, we deliver right to your doorstep. Start your journey to a greener world with us, and we'll guide you every step of the way.
                 </p>
  </div>
      <div>
          <p className='text-xl font-medium mb-5'>SHOP</p>
             <ul className='flex flex-col gap-1 text-gray-600'>
               <li>Home</li>
               <li>About</li>
               <li>Delivery</li>
               <li>Privacy policy</li>
             </ul>
      </div>
      <div>
        <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
             <li>037 786 4536</li>
             <li>contact@plantgallery.com</li>
          </ul>
      </div>
    </div>
  <div>
    <hr/>
    <p className='py-5 text-sm text-center'>2025@ plant gallery.com</p>
  </div>
  
 </div>
    
  )
}

export default Footer