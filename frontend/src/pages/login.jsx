import React, { useState, useEffect } from 'react'
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login')
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext)
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        } else {
          toast.error(response.data.message)
        }

      } else {
        const response = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        }
        toast.error(response.data.message)

      }



    } catch (error) {

      console.log(error);
      toast.error(error.message);
    }
  }
   useEffect(() => {
      if (token) {
        navigate('/');
      }
    }, [token]);
   


    // 👉 handle login or signup logic here 
  

  return (
    <form
      onSubmit={onSubmitHandler}
      className="max-w-md mx-auto bg-white p-8 mt-20 rounded-xl shadow-md space-y-6"
    >
      {/* Title */}
      <div>
        <p className="text-2xl font-bold text-gray-800 mb-2 text-center">
          {currentState}
        </p>
        <hr className="border-gray-300" />
      </div>

      {/* Name input only for Sign Up */}
      {currentState !== 'Login' && (
        <input onChange={(e) => setName(e.target.value)} value={name}
          type="text"
          className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name"
          required
        />
      )}

      {/* Email & Password */}
      <input onChange={(e) => setEmail(e.target.value)} value={email}
        type="email"
        className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Email"
        required
      />
      <input onChange={(e) => setPassword(e.target.value)} value={password}
        type="password"
        className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Password"
        required
      />

      {/* Footer links */}
      <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-600">
        <p className="hover:underline cursor-pointer">Forgot your password?</p>
        {currentState === 'Login' ? (
          <p
            onClick={() => setCurrentState('Sign Up')}
            className="hover:underline cursor-pointer mt-2 sm:mt-0"
          >
            Create an account
          </p>
        ) : (
          <p
            onClick={() => setCurrentState('Login')}
            className="hover:underline cursor-pointer mt-2 sm:mt-0"
          >
            Already have an account?
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold transition"
      >
        {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
      </button>
    </form>
  )
}

export default Login
