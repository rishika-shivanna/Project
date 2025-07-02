import { useState, useEffect } from 'react';
import React, { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

const MenuList = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [topOffset, setTopOffset] = useState(56); 
  const [scrolled, setScrolled] = useState(false);
  const maxScroll = 56;

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const newTop = Math.max(0, maxScroll - scrollY);
      setTopOffset(newTop);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#product' },
    { name: 'Contact', href: '#contact' },
    { name: 'Blog', href: '#blog' },
  ];

  return (
    <>
      <nav
        className={`fixed left-0 w-full bg-white shadow-md px-6 py-4 flex justify-between items-center transition-all duration-300 ease-in-out ${
        scrolled ? "z-50" : "z-30"
      }`}
        style={{
          top: `${topOffset}px`,
        }}
      >
        <div className="flex items-center">
          <img src="/Logo.png" alt="Logo" className="h-10 w-auto" />
        </div>

        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          {navLinks.map((link) => (
            <li key={link.name} className="hover:text-red-600">
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
        </ul>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <XMarkIcon className="h-6 w-6 text-gray-800" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-gray-800" />
            )}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-white px-6 py-6 flex flex-col gap-6 text-lg font-medium text-gray-700 md:hidden"
        style={{ top: `${topOffset + 64}px` }}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </>
  );
};

export default MenuList;
