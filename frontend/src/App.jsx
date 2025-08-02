import React from 'react';
import { Routes, Route } from 'react-router-dom'; // <-- BrowserRouter remove karala

import Home from './pages/home';
import Collection from './pages/Collection';
import About from './pages/about';
import Product from './pages/product';
import Contact from './pages/contact';
import Order from './pages/order';
import Login from './pages/login';
import Cart from './pages/cart';
import  PlaceOrder  from './pages/PlaceOrder';
import Navbar from './components/navbar';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify';


function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <ToastContainer />
        <Navbar />
        <SearchBar />
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<Collection />} path="/collection" />
          <Route element={<About />} path="/about" />
          <Route element={<Product />} path="/product/:productId" />
          <Route element={<Contact />} path="/contact/" />
          <Route element={<Order />} path="/order" />
          <Route element={<Login />} path="/login" />
          <Route element={<Cart />} path="/cart" />
          <Route element={<PlaceOrder />} path="/placeorder" />
          <Route element={<Verify />} path="/verify" />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
