import React from 'react';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-gray-800">
      <h1 className="text-4xl font-bold mb-10 text-center text-green-700">Contact Us</h1>

      <div className="bg-white shadow-lg rounded-xl p-8 space-y-8">

        {/* Address Section */}
        <div>
          <h2 className="text-xl font-semibold mb-1">Our Location</h2>
          <p className="text-gray-600">Plant Gallery Shop</p>
          <p className="text-gray-600">354/1 Thorayaya, Dambulla Road, Kurunegala</p>
        </div>

        {/* Phone Section */}
        <div>
          <h2 className="text-xl font-semibold mb-1">Phone</h2>
          <p className="text-gray-600">037 762 3456</p>
        </div>

        {/* Operating Hours */}
        <div>
          <h2 className="text-xl font-semibold mb-1">Operating Hours</h2>
          <p className="text-gray-600">Monday to Friday: 9:00 AM – 5:00 PM</p>
        </div>
        
      </div>
    </div>
  );
};

export default Contact;
