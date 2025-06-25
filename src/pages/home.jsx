import React from 'react';
import Product from './product';

const Home = () => {
  return (
    <div className="bg-blue-300">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="text-xl ml-10 font-semibold text-green-600">MyApp</div>
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-green-600 cursor-pointer">Home</li>
          <li className="hover:text-green-600 cursor-pointer">About</li>
          {/* Scroll link to Product section */}
          <li className="hover:text-green-600 cursor-pointer">
            <a href="#product">Product</a>
          </li>
          <li className="hover:text-green-600 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Welcome Section */}
      <div className="mt-[10px] flex justify-center items-center h-screen">
        <h1 className="text-white text-4xl font-bold">Welcome to Neuva Life Sciences</h1>
      </div>

      {/* Product Section */}
      <section id="product" className="px-0 py-0 bg-white">
        <Product />
      </section>
    </div>
  );
};

export default Home;
