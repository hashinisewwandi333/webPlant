import React, { useState } from 'react'
import { assets } from '../assets/assets'


const Add = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    subCategory: '',
    range: '',
    sizes: [],
    bestseller: false,
    images: []
  })

  const handleImageUpload = (e, index) => {
    const file = e.target.files[0]
    if (!file) return;
    const updatedImages = [...formData.images]
    updatedImages[index] = URL.createObjectURL(file)
    setFormData({ ...formData, images: updatedImages })
  }

  const handleSizeToggle = (size) => {
    const updatedSizes = formData.sizes.includes(size)
      ? formData.sizes.filter(s => s !== size)
      : [...formData.sizes, size]
    setFormData({ ...formData, sizes: updatedSizes })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
     const request = new FormData();

  request.append('name', formData.name);
  request.append('description', formData.description);
  request.append('price', formData.price);
  request.append('bestseller', formData.bestseller.toString());
  request.append('category', formData.category);
  request.append('subCategory', formData.subCategory);

  // Append sizes as JSON string or single values
  formData.sizes.forEach(size => {
    request.append('sizes', size); // same as --form 'sizes="M"'
  });

  // Append images with keys image1, image2, image3, etc.
  const imageInputs = document.querySelectorAll('input[type="file"]');
  imageInputs.forEach((input, idx) => {
    if (input.files[0]) {
      request.append(`image${idx + 1}`, input.files[0]);
    }
  });

  fetch('http://localhost:4000/api/product/add', {
    method: 'POST',
    headers: {
      'token': localStorage.getItem('token')
    },
    body: request
  })
  .then(res => res.json())
  .then(data => {
    console.log('Success:', data);
  })
  .catch(err => {
    console.error('Error:', err);
  });
  
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col w-full items-start gap-3'>
      <div>
        <p className='mb-2'>Upload Images</p>
        <div className='flex gap-2'>
          {[0, 1, 2, 3].map((i) => (
            <label key={i} htmlFor={`image${i}`}>
              <img className='w-20 h-20 object-cover' src={formData.images[i] || assets.upload_area} alt="" />
              <input type="file" id={`image${i}`} hidden onChange={(e) => handleImageUpload(e, i)} />
            </label>
          ))}
        </div>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Plant Name</p>
        <input className='w-full max-w-[500px] px-3 py-2' type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
      </div>

      <div className='w-full'>
        <p className='mb-2'>Description</p>
        <textarea className='w-full max-w-[500px] px-3 py-2' value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
      </div>

      <div className='flex flex-col sm:flex-row gap-3 w-full'>
        <div>
          <p className='mb-2'>Category</p>
          <select className='px-3 py-2' value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
            <option value="">Select</option>
            <option value="Indoor">Indoor</option>
            <option value="Outdoor">Outdoor</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Subcategory</p>
          <select className='px-3 py-2' value={formData.subCategory} onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}>
            <option value="">Select</option>
            <option value="Low">Low</option>
            <option value="Direct">Direct</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Range</p>
          <select className='px-3 py-2' value={formData.range} onChange={(e) => setFormData({ ...formData, range: e.target.value })}>
            <option value="plant">Plant</option>
            <option value="flower">Flower</option>
          </select>
        </div>
      </div>

      <div>
        <p className='mb-2'>Material</p>
        <div className='flex gap-3 flex-wrap'>
          {["Plastic", "Titenium", "Polythine/Rootball"].map(size => (
            <p key={size} onClick={() => handleSizeToggle(size)} className={`cursor-pointer px-3 py-1 border rounded ${formData.sizes.includes(size) ? 'bg-green-200' : 'bg-gray-100'}`}>
              {size}
            </p>
          ))}
        </div>
      </div>

      <div className='w-full sm:w-[200px]'>
        <p className='mb-2'>Price (LKR)</p>
        <input className='w-full px-3 py-2' type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
      </div>

      <div className='flex gap-2 mt-2'>
        <input type="checkbox" id='bestseller' checked={formData.bestseller} onChange={() => setFormData({ ...formData, bestseller: !formData.bestseller })} />
        <label htmlFor="bestseller" className='cursor-pointer'>Add to Bestseller</label>
      </div>

      <button className='w-28 py-3 mt-4 bg-green-400 text-white' type="submit">Add Plant</button>
    </form>
  )
}

export default Add

