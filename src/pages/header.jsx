import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from 'react-icons/fa6';

const Header = () => {
  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-orange-500 text-white px-4 py-3 text-sm">
      {/* Contact Info Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        {/* Left: Email, Phone, WhatsApp */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-6 items-start sm:items-center">
          <div className="flex items-center gap-2">
            <FaEnvelope />
            <span className="text-xs sm:text-sm">customercare@neuvalifesciences.com</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhone />
            <span className="text-xs sm:text-sm">+91 9403892209</span>
          </div>
          <div className="flex items-center gap-2">
            <FaWhatsapp />
            <span className="text-xs sm:text-sm">+91 9313407899</span>
          </div>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-3 justify-start md:justify-end pt-2 md:pt-0">
          <span className="text-xs sm:text-sm">Follow Us:</span>
          <FaFacebookF className="cursor-pointer hover:text-gray-200" />
          <FaTwitter className="cursor-pointer hover:text-gray-200" />
          <FaYoutube className="cursor-pointer hover:text-gray-200" />
          <FaInstagram className="cursor-pointer hover:text-gray-200" />
        </div>
      </div>
    </div>
  );
};

export default Header;
