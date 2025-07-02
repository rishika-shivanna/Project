import React from "react";
import { FaPhoneAlt, FaEnvelopeOpen, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#ff6600] text-white w-full font-sans">
      <div className="max-w-screen-xl mx-auto px-6 pt-10 pb-4 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
          Neuva Life Sciences
        </h2>
      </div>

      <div className="max-w-screen-xl mx-auto px-6">
        <hr className="border-t-2 border-white opacity-40 mb-10" />
      </div>

      <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 px-6 pb-16">
        {/* Reach Us */}
        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Reach us</h4>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <FaPhoneAlt className="text-2xl" />
              <a href="tel:9313407899" className="hover:underline">
                9313407899
              </a>
              <span>|</span>
              <a href="tel:9403892209" className="hover:underline">
                9403892209
              </a>
            </div>

            <div className="flex items-start gap-2">
              <FaEnvelopeOpen className="text-2xl mt-1" />
              <a
                href="mailto:customercare@neuvalifsciences.com"
                className="hover:underline"
              >
                customercare@neuvalifsciences.com
              </a>
            </div>

            <div className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-2xl mt-1" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=135+4th+Cross+Century+Eden+SH+9+Bisuvana+halli+Doddaballapur+Main+Road+Bengaluru+Karnataka+561203"
                className="hover:underline"
              >
                #135, 4th Cross, Century Eden, SH 9, Bisuvana halli,
                Doddaballapur Main Road, Bengaluru, Karnataka - 561203
              </a>
            </div>
          </div>
        </div>

        {/* Company */}
        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
            <li><a href="#" className="hover:underline">Blogs</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Legal</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Terms & Services</a></li>
            <li><a href="#" className="hover:underline">Terms of Use</a></li>
            <li><a href="#" className="hover:underline">Refund Policy</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Techlabz Keybox</a></li>
            <li><a href="#" className="hover:underline">Downloads</a></li>
            <li><a href="#" className="hover:underline">Forum</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="bg-white p-6 w-full rounded-lg text-black space-y-3">
          <h4 className="text-xl font-semibold">Join Our Newsletter</h4>
          <div className="flex flex-col sm:flex-row rounded-md overflow-hidden border border-gray-300">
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
