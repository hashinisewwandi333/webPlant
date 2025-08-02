import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400 w-full h-80 bg-green-50'>
      <div className='w-full sm:w-1/2 flex flex-col items-center justify-center text-center sm:text-left p-6'>
        <div className='flex items-center gap-2 justify-center sm:justify-start'>
          <p className='w-6 h-[2px] bg-amber-400'></p>
          <p className='font-medium text-sm text-green-700'>GREEN YOUR SPACE</p>
        </div>
        <h1 className='text-2xl sm:text-3xl font-bold text-green-800 mt-2'>Shop the Best Plants Today!</h1>
        <button className='mt-4 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700'>
          Shop Now
        </button>
      </div>
      <img className='w-full sm:w-1/2 object-cover' src={assets.herro} alt='Plant Shop Banner' />
    </div>
  );
}

export default Hero
