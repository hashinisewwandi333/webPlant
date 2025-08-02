import React, { useEffect, useState } from 'react'
import axios from 'axios'

const List = () => {
  const [list, setList] = useState([])

  const fetchList = async () => {
    try {
      const response = await axios.get(import.meta.env.VITE_BACKEND_URL + '/api/product/list')
      if (Array.isArray(response.data)) {
        setList(response.data)
      } else if (Array.isArray(response.data.products)) {
        setList(response.data.products)
      } else if (Array.isArray(response.data.data)) {
        setList(response.data.data)
      } else {
        setList([])
      }
    } catch (error) {
      console.error("Error fetching list:", error)
    }
  }

  // ✅ FIXED removeProduct function
  const removeProduct = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/product/remove/${id}`, { data:{id} })
      // ✅ Remove from list after successful deletion
      setList(prev => prev.filter(item => item._id !== id))
    } catch (error) {
      console.error("Error deleting product:", error)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className="overflow-x-auto mt-8">
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 border">Image</th>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Category</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item, index) => (
            <tr key={index} className="text-center border">
              <td className="border px-4 py-2">
                <img
                  src={`http://localhost:4000/${item.images?.[0]}` || 'https://dummyimage.com/50x50/cccccc/000000&text=No+Image'}
                  alt={item.name}
                  className="w-12 h-12 object-cover mx-auto"
                />
              </td>
              <td className="border px-4 py-2">{item.name}</td>
              <td className="border px-4 py-2">{item.category}</td>
              <td className="border px-4 py-2">Rs.{item.price}</td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => removeProduct(item._id)}
                  className="text-red-600 font-bold"
                >
                  DELETE
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default List
