import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from 'react-icons/fa6';

const HeaderMain = () => {
  return (
    <>
    <div className="bg-orange-500 text-white px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm">
      <div className="flex flex-wrap items-center gap-10">
        <div className="flex items-center gap-2">
          <FaEnvelope />
          <span>customercare@neuvalifesciences.com</span>
        </div>
        <div className="flex items-center gap-2">
          <FaPhone />
          <span>+91 9403892209</span>
        </div>
        <div className="flex items-center gap-2">
          <FaWhatsapp />
          <span>+91 9313407899</span>
        </div>
      </div>

      <div className="flex items-center gap-5 mt-2 md:mt-0">
        <span>Follow Us:</span>
        <FaFacebookF className="cursor-pointer hover:text-gray-200" />
        <FaTwitter className="cursor-pointer hover:text-gray-200" />
        <FaYoutube className="cursor-pointer hover:text-gray-200" />
        <FaInstagram className="cursor-pointer hover:text-gray-200" />
      </div>
    </div>
    </>
  )
}

export default HeaderMain;