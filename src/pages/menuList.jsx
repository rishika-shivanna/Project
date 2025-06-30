import React, { useState, useEffect } from 'react';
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
    { name: 'Blog', href: '#blog' },
  ];

  return (
    <>
      <nav
        className="fixed left-0 w-full z-50 bg-white shadow-md px-6 py-4 flex justify-between items-center transition-all duration-300 ease-in-out"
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
        <div className="fixed inset-0 z-40 bg-white px-6 py-6 flex flex-col gap-6 text-lg font-medium text-gray-700 md:hidden top-32">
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