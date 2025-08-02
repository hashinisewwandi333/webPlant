import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import { IoMdArrowDropdown } from "react-icons/io";
import ProductItem from '../components/ProductItem';

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relavent');

  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    setSubCategory(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  // ✅ Filter + sort logic
  const applyFilterAndSort = () => {
    let filtered = [...products];

    if (showSearch && search) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      filtered = filtered.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      filtered = filtered.filter(item => subCategory.includes(item.subCategory));
    }

    switch (sortType) {
      case "low-high":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilterProducts(filtered);
  };

  useEffect(() => {
    applyFilterAndSort();
  }, [products, category, subCategory, search, showSearch, sortType]);

  return (
    <div className="pt-10 border-t">
      <div className="flex flex-col sm:flex-row gap-10">
        {/* Filters Section */}
        <div className="min-w-60">
          <div
            onClick={() => setShowFilter(!showFilter)}
            className="my-2 text-xl flex items-center gap-2 cursor-pointer"
          >
            FILTERS
            <IoMdArrowDropdown className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} />
          </div>

          {/* Category Filter */}
          <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className="mb-3 text-sm font-medium">CATEGORIES</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              {['Outdoor', 'Indoor', 'Cactus'].map((cat) => (
                <label key={cat} className="flex gap-2">
                  <input className="w-3" type="checkbox" value={cat} onChange={toggleCategory} />
                  {cat} Plants
                </label>
              ))}
            </div>
          </div>

          {/* Light Requirement Filter */}
          <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className="mb-3 text-sm font-medium">LIGHT REQUIREMENT</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              {['Low', 'Bright', 'Direct'].map((light) => (
                <label key={light} className="flex gap-2">
                  <input className="w-3" type="checkbox" value={light} onChange={toggleSubCategory} />
                  {light} Light
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Product Display */}
        <div className="flex-1">
          <div className="flex justify-between text-base sm:text-2xl mb-4">
            <h1 className="flex gap-1">
              <span>ALL</span>
              <span>COLLECTION</span>
            </h1>
            <select
              onChange={(e) => setSortType(e.target.value)}
              className="border-2 border-gray-300 text-sm px-2"
            >
              <option value="relavent">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filterProducts.map((item) => (
              
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.images}
                name={item.name}
                range={item.range}
                price={item.price}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
