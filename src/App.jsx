import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';
import Blog from './pages/blog';
import NotFound from './pages/notFound';
import HeaderMain from './pages/header';
import MenuList from './pages/menuList';
import Footer from './pages/footer';
import React, { useState } from 'react';

function App() {
  const [activeSection, setActiveSection] = useState("home");
  return (
    <>
    <HeaderMain activeSection={activeSection} />
      <MenuList activeSection={activeSection} />
      <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    <Footer />
    </>
    
  );
}

export default App;
