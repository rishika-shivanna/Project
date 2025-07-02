import { useState } from "react";
import Product from "./product";
import HeaderMain from './header';
import MenuList from './menuList';
import Contact from "./contact";
import Blog from "./blog";
import About from "./about";
import Footer from "./footer";
import LandingPage from "./landingPage";
import Whatsapp from "./whatsapp";
import Gallery from "./gallery";


const Home = () => {
  const [activeSection] = useState("home");
  return (
    <div>
      <HeaderMain activeSection={activeSection} />
      <MenuList activeSection={activeSection} />
      
      <section id="home" className="px-0 py-0 bg-white pt-5">
        <LandingPage />
      </section>

      <section className="px-0 py-0 bg-white pt-5">
        <Whatsapp />
        </section>

      {/* About Section */}
      <section id="about" className="px-0 py-0 bg-white pt-20">
        <About />
      </section>
      {/* Product Section */}
      <section id="product" className="px-0 py-0 bg-white pt-5">
        <Product />
      </section>

      <section id="gallery" className="px-0 py-0 bg-white pt-5">
        <Gallery />
      </section>
      <section id="blog" className="px-0 py-0 bg-white pt-5">
        <Blog />
      </section>
        <section id="contact" className="px-0 py-0 bg-white">
        <Contact />
      </section>
        <Footer />   
    </div>
  );
};

export default Home;
