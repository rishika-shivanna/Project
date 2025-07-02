import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa6";
import { useState } from "react";

const HeaderMain = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [scroll, setScroll] = useState(0);

  return (
    <div className="fixed top-0 left-0 w-full z-40 bg-orange-500 text-white px-4 sm:px-6 py-4 sm:py-5 text-sm">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
        {/* 👇 Mobile: Collapsed Header Line */}
        <div className="w-full md:hidden flex justify-between items-center">
          <span className="font-semibold text-base">Contact Details</span>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-white"
          >
            {showDetails ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>

        {/* 👇 Mobile: Expanded Info */}
        {showDetails && (
          <div className="flex flex-col gap-3 mt-3 md:hidden">
            <a
              href="mailto:customercare@neuvalifesciences.com"
              className="flex items-center gap-2 hover:text-green-200"
            >
              <FaEnvelope />
              <span>customercare@neuvalifesciences.com</span>
            </a>

            <a
              href="tel:+919403892209"
              className="flex items-center gap-2 hover:text-green-200"
            >
              <FaPhone />
              <span>+91 9403892209</span>
            </a>

            <a
              href="https://wa.me/919313407899"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-green-200"
            >
              <FaWhatsapp />
              <span>+91 9313407899</span>
            </a>

            <div className="flex items-center gap-4">
              <span>Follow Us:</span>
              <a
                href="https://www.facebook.com/neuvalifesciences"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="cursor-pointer hover:text-green-200" />
              </a>
              <a
                href="https://www.instagram.com/neuva_life_sciences/?igsh=cDczZW11eTRnMGpo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="cursor-pointer hover:text-green-200" />
              </a>
            </div>
          </div>
        )}

        <div className="hidden md:grid grid-cols-1 items-center w-full ml-0 xl:ml-5">
          <div className="flex justify-between items-center gap-6 xl:gap-12 w-full">
            {/* Left: Contact Info */}
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="mailto:customercare@neuvalifesciences.com"
                className="flex items-center gap-2 hover:text-green-200"
              >
                <FaEnvelope />
                <span>customercare@neuvalifesciences.com</span>
              </a>

              <a
                href="tel:+919403892209"
                className="flex items-center gap-2 hover:text-green-200"
              >
                <FaPhone />
                <span>+91 9403892209</span>
              </a>

              <a
                href="https://wa.me/919313407899"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-200"
              >
                <FaWhatsapp />
                <span>+91 9313407899</span>
              </a>
            </div>

            {/* Right: Social Icons */}
            <div className="flex items-center gap-3 xl:gap-5">
              <span>Follow Us:</span>
              <a
                href="https://www.facebook.com/neuvalifesciences"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="cursor-pointer hover:text-green-200" />
              </a>
              <a
                href="https://www.instagram.com/neuva_life_sciences/?igsh=cDczZW11eTRnMGpo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="cursor-pointer hover:text-green-200" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderMain;
