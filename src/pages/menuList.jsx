import React, { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

const MenuList = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [topOffset, setTopOffset] = useState(56);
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

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#product' },
    { name: 'Contact', href: '#contact' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Blog', href: '#blog' },
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav
        className="fixed left-0 w-full z-[9999] bg-white shadow-md px-6 py-4 flex items-center transition-all duration-300 ease-in-out"
        style={{ top: `${topOffset}px` }}
      >
        <div className="flex w-full items-center justify-between">
          {/* Hamburger icon - visible only on mobile */}
          <div className="md:hidden">
            <button
              aria-label="Open menu"
              onClick={() => setIsOpen(true)}
              className="focus:outline-none"
            >
              <Bars3Icon className="h-7 w-7 text-gray-800" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 text-center md:text-left">
            <img src="/Logo.png" alt="Logo" className="h-10 w-auto mx-auto md:mx-0" />
          </div>

          {/* Desktop nav links */}
          <ul className="hidden md:flex gap-8 font-medium text-gray-700 ml-8">
            {navLinks.map((link) => (
              <li key={link.name} className="hover:text-red-600">
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setIsOpen(false)}
          />

      {/* Slide-in Menu */}
      <div className={`relative bg-white w-full mt-20 mx-4 rounded-xl shadow-lg p-6 transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-bold">Menu</span>
              <button
                aria-label="Close menu"
                onClick={() => setIsOpen(false)}
                className="focus:outline-none"
              >
                <XMarkIcon className="h-7 w-7 text-gray-800" />
              </button>
              <nav className="flex flex-col gap-4 text-lg font-medium text-gray-700">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="hover:text-red-600 px-2 py-2 rounded hover:bg-gray-100"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            </div>

            
          </div>
        </div>
      )}

      {/* Removed custom animation, using Tailwind transition classes */}
    </>
  );
};

export default MenuList;
