import React from "react";
import { FaPhoneAlt, FaEnvelopeOpen, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#ff6600] text-white w-full font-sans">
      {" "}
      <div className="container w-full p-10 pb-4 text-center">
        <h2 className="text-5xl ml-28 font-semibold">Neuva Life Sciences</h2>
      </div>
      <div className="container px-10">
        <hr className="md:w-[1425px] border-t-2 border-white opacity-40 mb-10" />{" "}
      </div>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 px-10 pb-16">
        <div className="space-y-4">
          <h4 className="text-xl font-semibold ml-5">Reach us</h4>

          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center space-x-2">
              <a
                href="tel:9313407899"
                className="flex items-center space-x-1 text-white hover:underline"
              >
                <FaPhoneAlt className="text-2xl" />
                <span>9313407899</span>
              </a>
              <span className="text-white">|</span>
              <a href="tel:9403892209" className="text-white hover:underline">
                <span>9403892209</span>
              </a>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <a
              href="mailto:customercare@neuvalifsciences.com"
              className="flex items-center space-x-1 text-white hover:underline"
            >
              <FaEnvelopeOpen className="text-2xl" />
              <span>customercare@neuvalifsciences.com</span>
            </a>
          </div>

          <div className="flex items-center justify-center space-x-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=135+4th+Cross+Century+Eden+SH+9+Bisuvana+halli+Doddaballapur+Main+Road+Bengaluru+Karnataka+561203"
              className="flex items-center space-x-4 text-white hover:underline"
            >
              <FaMapMarkerAlt className="text-7xl -mt-4" />
              <span>
                {" "}
                #135, 4th Cross, Century Eden, SH 9, Bisuvana halli,
                Doddaballapur Main Road, Bengaluru, Karnataka - 561203
              </span>
            </a>
          </div>
        </div>

        <div className="ml-24 space-y-4">
          <h4 className="text-xl font-semibold">Company</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Blogs
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Legal</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms & Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms of Use
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Refund Policy
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-4 -ml-10">
          <h4 className="text-xl font-semibold">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Techlabz Keybox
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Downloads
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Forum
              </a>
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 w-[350px] -ml-24 rounded-lg text-black space-y-3">
          <h4 className="text-xl font-semibold">Join Our Newsletter</h4>
          <div className="flex rounded-md overflow-hidden border border-gray-300">
            <input
              type="email"
              placeholder="Your email address"
              className="p-3 w-full focus:outline-none"
            />
            <button className="bg-black text-white px-5 py-3 font-semibold text-lg hover:bg-gray-800 transition-colors duration-200">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-gray-600">
            * Will send you weekly updates for your better tool management.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
