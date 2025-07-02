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
    <div className="w-full max-w-[110vw]">
      {/* Fixed Header */}
      <HeaderMain activeSection={activeSection} />

      {/* Fixed Navbar */}
      <MenuList activeSection={activeSection} />

      {/* Add enough top padding to push content below fixed Header + Navbar */}
      <div className="pt-[120px]"> {/* Adjust as needed */}
        <section id="home" className="bg-white">
          <LandingPage />
        </section>

        <section className="bg-white">
          <Whatsapp />
        </section>

        <section id="about" className="bg-white">
          <About />
        </section>

        <section id="product" className="bg-white">
          <Product />
        </section>

        <section id="gallery" className="bg-white">
          <Gallery />
        </section>

        <section id="blog" className="bg-white">
          <Blog />
        </section>

        <section id="contact" className="bg-white">
          <Contact />
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
