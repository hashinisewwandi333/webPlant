import React from 'react'
import { useState } from 'react';
import axios from 'axios'
import { backendUrl } from '../App';

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();

            const response = await axios.post(backendUrl + '/api/user/admin', { email, password })
            if (response.data.success) {
                setToken(response.data.token);

            } else {
                toast.error(response.data.message);

            }



        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    return (
       <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
  <div className="bg-white shadow-xl rounded-2xl px-10 py-8 w-full max-w-md border border-green-200">
    <h1 className="text-3xl font-bold text-green-700 text-center mb-6">🌿 Plant Shop Admin</h1>

    <form onSubmit={onSubmitHandler}>
      <div className="mb-5">
        <label className="block text-sm font-medium text-green-800 mb-1">Email Address</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type="email"
          placeholder="admin@plants.com"
          required
          className="w-full px-4 py-2 border border-green-300 rounded-md outline-none focus:ring-2 focus:ring-green-400 transition"
        />
      </div>

      <div className="mb-5">
        <label className="block text-sm font-medium text-green-800 mb-1">Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          placeholder="********"
          required
          className="w-full px-4 py-2 border border-green-300 rounded-md outline-none focus:ring-2 focus:ring-green-400 transition"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-md font-semibold transition"
      >
        Login
      </button>
    </form>
  </div>
</div>

    )
}

export default Login