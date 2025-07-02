import { useState } from "react";
import Product from "./product";
import HeaderMain from "./header";
import MenuList from "./menuList";
import Contact from "./contact";
import Blog from "./blog";
import About from "./about";
import Footer from "./footer";
import LandingPage from "./landingPage";
import Whatsapp from "./whatsapp";
import Gallery from "./gallery";

const Home = () => {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="max-w-[110vw]">
      <HeaderMain activeSection={activeSection} />
      <MenuList activeSection={activeSection} setActiveSection={setActiveSection} />

      <div className="pt-[180px]">
        <section id="home" className="bg-white">
          <LandingPage />
        </section>

        <section className="bg-white">
          <Whatsapp />
        </section>

        <section id="about" className="bg-white">
          <About />
        </section>

        <section id="product" className="bg-white mt-10">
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
