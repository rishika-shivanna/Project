// import { useState } from 'react';
// import {Bars3Icon, XMarkIcon} from '@heroicons/react/24/solid';

// const MenuList = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const toggleMenu = () => setIsOpen(!isOpen);

//   return (
//     <>
//     <nav className="fixed top-14 left-0 w-full z-50 bg-white shadow-md px-6 py-4 flex justify-between items-center">
//         <div className="text-xl ml-10 font-semibold text-green-600">
//             <img src='/Logo.png' alt='Logo' className='h-12 w-60 inline-block mr-2' />
//         </div>


//         <ul className="flex gap-6 text-gray-700 font-medium mr-0 md:mr-5">
//           <li className="hover:text-green-600 cursor-pointer">
//             <a href='/'>HOME</a>
//           </li>
//           <li className="hover:text-green-600 cursor-pointer">
//             <a href='#about'>ABOUT</a>
//           </li>
//           <li className="hover:text-green-600 cursor-pointer">
//             <a href='#product'>PRODUCTS</a>
//           </li>
//           <li className="hover:text-green-600 cursor-pointer">
//             <a href='#contact'>CONTACT</a>
//           </li>
//           <li className="hover:text-green-600 cursor-pointer">
//             <a href='#blog'>BLOG</a>
//           </li>
//         </ul>

//         <div className='md:hidden'>
//           <button onClick={toggleMenu}>
//             {isOpen ? (
//               <XMarkIcon className='h-6 w-6 text-gray-800' />
//             ):(
//               <Bars3Icon className='h-6 w-6 text-gray-800' />
//             )}
//             </button>
//         </div>
//       </nav>

//       {isOpen && (
//         <div className="fixed top-14 left-0 w-full bg-white shadow-md md:hidden z-40">
//           <ul className="flex flex-col gap-4 px-6 py-4 text-gray-700 font-medium">
//             <li className="hover:text-green-600">
//               <a href="/" onClick={() => setIsOpen(false)}>HOME</a>
//             </li>
//             <li className="hover:text-green-600">
//               <a href="#about" onClick={() => setIsOpen(false)}>ABOUT</a>
//             </li>
//             <li className="hover:text-green-600">
//               <a href="#product" onClick={() => setIsOpen(false)}>PRODUCTS</a>
//             </li>
//             <li className="hover:text-green-600">
//               <a href="#contact" onClick={() => setIsOpen(false)}>CONTACT</a>
//             </li>
//             <li className="hover:text-green-600">
//               <a href="#blog" onClick={() => setIsOpen(false)}>BLOG</a>
//             </li>
//           </ul>
//         </div>
//       )}
//     </>
    
//   );
// };

// export default MenuList;


import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

const MenuList = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="fixed top-14 left-0 w-full z-50 bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/Logo.png" alt="Logo" className="h-12 w-60" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-green-600">
            <a href="/">HOME</a>
          </li>
          <li className="hover:text-green-600">
            <a href="#about">ABOUT</a>
          </li>
          <li className="hover:text-green-600">
            <a href="#product">PRODUCTS</a>
          </li>
          <li className="hover:text-green-600">
            <a href="#contact">CONTACT</a>
          </li>
          <li className="hover:text-green-600">
            <a href="#blog">BLOG</a>
          </li>
        </ul>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? (
              <XMarkIcon className="h-6 w-6 text-gray-800" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-gray-800" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed top-14 left-0 w-full bg-white shadow-md md:hidden z-40">
          <ul className="flex flex-col gap-4 px-6 py-4 text-gray-700 font-medium">
            <li className="hover:text-green-600">
              <a href="/" onClick={() => setIsOpen(false)}>HOME</a>
            </li>
            <li className="hover:text-green-600">
              <a href="#about" onClick={() => setIsOpen(false)}>ABOUT</a>
            </li>
            <li className="hover:text-green-600">
              <a href="#product" onClick={() => setIsOpen(false)}>PRODUCTS</a>
            </li>
            <li className="hover:text-green-600">
              <a href="#contact" onClick={() => setIsOpen(false)}>CONTACT</a>
            </li>
            <li className="hover:text-green-600">
              <a href="#blog" onClick={() => setIsOpen(false)}>BLOG</a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default MenuList;