import React from "react";
import { FaPhoneAlt, FaEnvelopeOpen, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#ff6600] text-white w-full font-sans flex flex-col">
      <div className="max-w-screen-xl mx-auto px-6 pt-10 pb-4 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
          Neuva Lifesciences
        </h2>
      </div>
      <div>
        <div className="max-w-screen-xl mx-auto px-10">
          <hr className="border-t-2 border-white opacity-40 mb-10" />
        </div>

        <div className="max-w-screen-xl mx-auto mr-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 px-6 pb-10">
          <div className="flex flex-col lg:flex-row gap-6 flex-wrap w-full max-w-6xl">
            <h4 className="text-2xl ml-20 font-semibold">Details</h4>

            {/* Phone */}
            <div className="flex items-center gap-2 flex-nowrap w-full lg:w-auto">
              <FaPhoneAlt className="text-2xl flex-shrink-0" />
              <a
                href="tel:9313407899"
                className="hover:underline whitespace-nowrap"
              >
                9313407899
              </a>
              <span>|</span>
              <a
                href="tel:9403892209"
                className="hover:underline whitespace-nowrap"
              >
                9403892209
              </a>
            </div>

            {/* Email */}
            <div className="flex items-center gap-2 flex-nowrap w-full lg:w-auto">
              <FaEnvelopeOpen className="text-2xl flex-shrink-0" />
              <a
                href="mailto:customercare@neuvalifesciences.com"
                className="hover:underline whitespace-nowrap"
              >
                customercare@neuvalifesciences.com
              </a>
            </div>

            {/* Address */}
            <div className="flex items-start gap-2 flex-nowrap w-full lg:w-auto max-w-2xl">
              <FaMapMarkerAlt className="text-2xl flex-shrink-0 mt-1" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=135+4th+Cross+Century+Eden+SH+9+Bisuvana+halli+Doddaballapur+Main+Road+Bengaluru+Karnataka+561203"
                className="hover:underline whitespace-pre-line break-words"
              >
                #135, 4th Cross, Century Eden, SH 9, Bisuvana halli,
                Doddaballapur Main Road, Bengaluru, Karnataka - 561203
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4 ml-56">
            <h4 className="text-2xl -ml-5 font-semibold">Company</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="hover:underline"
                  onClick={e => {
                    e.preventDefault();
                    const section = document.getElementById('about');
                    if (section) {
                      const navHeight = 80; // Adjust to match your nav height
                      const y = section.getBoundingClientRect().top + window.scrollY - navHeight;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:underline"
                  onClick={e => {
                    e.preventDefault();
                    const section = document.getElementById('contact');
                    if (section) {
                      const navHeight = 80;
                      const y = section.getBoundingClientRect().top + window.scrollY - navHeight;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="hover:underline"
                  onClick={e => {
                    e.preventDefault();
                    const section = document.getElementById('blog');
                    if (section) {
                      const navHeight = 80;
                      const y = section.getBoundingClientRect().top + window.scrollY - navHeight;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                >
                  Blogs
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:underline"
                  onClick={e => {
                    e.preventDefault();
                    const section = document.getElementById('gallery');
                    if (section) {
                      const navHeight = 80;
                      const y = section.getBoundingClientRect().top + window.scrollY - navHeight;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                >
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-white p-6 w-full ml-48 rounded-lg text-black space-y-3 col-span-1 sm:col-span-2 lg:col-span-2">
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
    </div>
  );
};

export default Footer;
