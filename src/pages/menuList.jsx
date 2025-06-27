import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MenuList = () => {
  return (
    <nav className="fixed top-14 left-0 w-full z-50 bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="text-xl ml-10 font-semibold text-green-600">
            <img src='/Logo.png' alt='Logo' className='h-12 w-60 inline-block mr-2' />
        </div>
        <ul className="flex gap-6 text-gray-700 font-medium mr-0 md:mr-5">
          <li className="hover:text-green-600 cursor-pointer">
            <a href='/'>HOME</a>
          </li>
          <li className="hover:text-green-600 cursor-pointer">
            <a href='#about'>ABOUT</a>
          </li>
          <li className="hover:text-green-600 cursor-pointer">
            <a href='#product'>PRODUCTS</a>
          </li>
          <li className="hover:text-green-600 cursor-pointer">
            <a href='#contact'>CONTACT</a>
          </li>
          <li className="hover:text-green-600 cursor-pointer">
            <a href='#blog'>BLOG</a>
          </li>
        </ul>
      </nav>
  );
};

export default MenuList;
