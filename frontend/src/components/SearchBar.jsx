import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { RxCross2 } from "react-icons/rx";
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className="bg-white border-t border-b py-6 shadow-sm">
      <div className="w-[90%] sm:w-[75%] lg:w-[50%] mx-auto flex items-center gap-3 px-5 py-3 rounded-full bg-white border border-gray-300 shadow-md hover:shadow-lg transition-shadow">
        <img
          src={assets.search}
          alt="search"
          className="w-5 h-5 opacity-70"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search for your perfect plant..."
          className="flex-1 outline-none text-base bg-transparent text-gray-700"
        />
        <RxCross2
          onClick={() => setShowSearch(false)}
          className="w-5 h-5 text-gray-500 cursor-pointer hover:text-black"
        />
      </div>
    </div>
  ) : null;
};

export default SearchBar;

