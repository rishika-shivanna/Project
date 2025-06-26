<<<<<<< feature/aboutPage
import { useState } from "react";
import Product from "./product";
import HeaderMain from './header';
import MenuList from './menuList';
import Contact from "./contact";
=======
import HomeImage from "../../public/HomeImage.png";
import Product from '../pages/product';

import React, { useEffect, useState } from "react";

import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
>>>>>>> feature/project
import About from "./about";
import Footer from "./footer";
import LandingPage from "./landingPage";
import Whatsapp from "./whatsapp";

const Home = () => {
<<<<<<< feature/aboutPage
  const [activeSection] = useState("home");
=======
>>>>>>> feature/project
  return (
    <div>
      <HeaderMain activeSection={activeSection} />
      <MenuList activeSection={activeSection} />
      
      <section id="home" className="px-0 py-0 bg-white">
        <LandingPage />
      </section>

      <section className="px-0 py-0 bg-white">
        <Whatsapp />
        </section>

      {/* About Section */}
      <section id="about" className="px-0 py-0 bg-white">
        <About />
      </section>

      {/* Product Section */}
      <section id="product" className="px-0 py-0 bg-white">
        <Product />
      </section>

      
      <section id="contact" className="px-0 py-0 bg-white">
        <Contact />
      </section>

      <section className="px-0 py-0 bg-white">
        <Footer />
      </section>
      
    </div>
  );
};

export default Home;
