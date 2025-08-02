import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  const linkClasses = "flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors";
  const iconClasses = "w-5 h-5";

  return (
    <div className='w-[18%] min-h-screen bg-green-50 border-r shadow-sm'>
      <div className='flex flex-col gap-3 pt-8 pl-6 pr-4 text-[15px] font-medium text-green-900'>
        <h2 className='text-xl font-bold mb-4 text-green-800'>🌱 Plantation</h2>

        <NavLink 
          to="/add" 
          className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-green-200' : ''}`}
        >
          <img className={iconClasses} src={assets.add_icon} alt="Add" />
          <p className='hidden md:block'>Add Items</p>
        </NavLink>

        <NavLink 
          to="/list" 
          className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-green-200' : ''}`}
        >
          <img className={iconClasses} src={assets.order_icon} alt="List" />
          <p className='hidden md:block'>List Items</p>
        </NavLink>

        <NavLink 
          to="/orders" 
          className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-green-200' : ''}`}
        >
          <img className={iconClasses} src={assets.order_icon} alt="Orders" />
          <p className='hidden md:block'>Orders</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
