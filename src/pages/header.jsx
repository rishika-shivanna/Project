import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

const Header = () => {
  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-orange-500 text-white px-4 py-3 text-sm">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-6 items-start sm:items-center">
          <a
            href="mailto:customercare@neuvalifesciences.com"
            className="flex items-center gap-2 text-white hover:text-gray-300 "
          >
            <FaEnvelope />
            <span className="text-xs sm:text-sm">
              customercare@neuvalifesciences.com
            </span>
          </a>

          <a
            href="tel:+919403892209"
            className="flex items-center gap-2 hover:text-gray-300 "
          >
            <FaPhone />
            <span className="text-xs sm:text-sm">+91 9403892209</span>
          </a>
          <a
            href="https://wa.me/919313407899"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center hover:text-gray-300 gap-2 "
          >
            <FaWhatsapp />
            <span className="text-xs sm:text-sm">+91 9313407899</span>
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex mr-8 items-center gap-3 justify-start md:justify-end pt-2 md:pt-0">
          <span className="text-xs sm:text-sm">Follow Us:</span>
          <a
            href="https://www.facebook.com/neuvalifesciences?rdid=T4KB0eHSC4uzkKFD&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BojxkF1VA%2F#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200"
          >
            <FaFacebookF className="cursor-pointer" />
          </a>
          <a
            href="https://www.instagram.com/neuva_life_sciences/?igsh=cDczZW11eTRnMGpo#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200"
          >
            <FaInstagram className="cursor-pointer" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
