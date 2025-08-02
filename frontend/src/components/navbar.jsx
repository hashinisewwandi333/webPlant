import React, { useState, useContext } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { FaSunPlantWilt } from "react-icons/fa6";
import { IoIosArrowDropdown } from "react-icons/io";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const { setShowSearch,getCartCount,navigate,token,setToken,setCartItems} = useContext(ShopContext); // ✅ FIXED
  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    
}

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <FaSunPlantWilt className="text-5xl mr-2" />
        <span className="font-bold text-3xl text-green-400">Plant Gallery</span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden sm:flex gap-5 text-sm text-black">
        {["/", "/collection", "/about", "/contact"].map((path, i) => (
          <NavLink key={i} to={path} className="flex flex-col items-center gap-1">
            <p>{["HOME", "SHOP", "ABOUT", "CONTACT"][i]}</p>
            <hr className="w-2/4 border-none h-[1.5px] hidden" />
          </NavLink>
        ))}
      </ul>

      {/* Right Icons */}
      <div className="flex items-center gap-6">
        <img
          onClick={() => setShowSearch(true)}
          src={assets.search}
          className="w-15 cursor-pointer"
          alt="Search"
        />

        {/* Profile Dropdown */}
        <div className="group relative">
       <img onClick={()=> token ? null : navigate('/login')} className="w-13 cursor-pointer" src={assets.profile} alt="Profile" />
       {/* Dropdown Menu */}
          {
            token && <div className="group-hover:block hidden absolute right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
              <p className="cursor-pointer hover:text-black">My Profile</p>
              <p onClick={()=>navigate('/order')} className="cursor-pointer hover:text-black">Orders</p>
              <p onClick={logout} className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>
          }
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative">
        <img src={assets.cart} alt="Cart" className="w-9 transition-transform duration-300 group-hover:scale-110"
  />
  
  {/* Cart Count Badge */}
  <p className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center shadow-md">
    {getCartCount()}
    
  </p>
        </Link>

        {/* Mobile Menu Button */}
        <img
          onClick={() => setVisible(true)}
          src={assets.menu}
          className="w-8 cursor-pointer sm:hidden"
          alt="Menu"
        />
      </div>

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full bg-white transition-all duration-300 ${
          visible ? "w-64" : "w-0"
        } overflow-hidden shadow-lg`}
      >
        <div className="flex flex-col text-gray-600">
          <div onClick={() => setVisible(false)} className="flex items-center gap-4 p-3 cursor-pointer">
            <IoIosArrowDropdown className="text-5xl mr-2 rotate-90" />
            <p>Back</p>
          </div>
          <NavLink onClick={()=>setVisible(false)} className="py-2 pl-6 border" to="/">HOME</NavLink>
          <NavLink onClick={()=>setVisible(false)} className="py-2 pl-6 border" to="/collection">  COLLECTION</NavLink>
          <NavLink onClick={()=>setVisible(false)} className="py-2 pl-6 border" to="/about"> ABOUT</NavLink>
          <NavLink onClick={()=>setVisible(false)} className="py-2 pl-6 border" to="/contact">  CONTACT</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;