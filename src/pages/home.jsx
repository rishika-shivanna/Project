import React, { useEffect, useState } from "react";
import HomeImage from "/HomeImage.png";
import Product from "./product";

import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import About from "./about";
const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("home");
  return (
    <div>
      <div className="flex flex-col md:flex-row items-center min-h-screen px-6 md:px-20 bg-white">
        <div className="md:w-1/2 text-center md:text-left mt-10 md:-mt-52">
          <h1 className="text-blue-700 text-5xl md:text-6xl font-extrabold leading-tight">
            Neuva Life
            <br />
            Sciences
          </h1>
          <p className="text-orange-500 mt-5 font-bold tracking-wide text-lg uppercase">
            Cure Care and More
          </p>
          <p className="text-gray-700 mt-2 text-xl md:text-xl">
            Creating a foundation for lifelong learning in
            <br />
            Skin Care for Babies
          </p>
          <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded">
            Start Exploring
          </button>
        </div>

        <div className="relative md:w-1/2 flex justify-center">
          <img
            src={HomeImage}
            alt="Mom lifting baby"
            className="w-full mr-0 md:-mr-20 max-w-md md:max-w-2xl object-contain mt-10 md:-mt-36"
          />
        </div>
      </div>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-50"
        >
          <img
            src="/whatsapp.png"
            alt="WhatsApp"
            className="w-20 h-20 transition-transform hover:scale-110 cursor-pointer"
          />
        </a>

      {/* About Section */}
      <section id="about" className="px-0 py-0 bg-white">
        <About />
      </section>

      {/* Product Section */}
      <section id="product" className="px-0 py-0 bg-white">
        <Product />
      </section>
    </div>
  );
};

export default Home;
