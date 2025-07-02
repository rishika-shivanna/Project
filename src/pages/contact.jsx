import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaDiscord,
} from "react-icons/fa";
import ImageSend from "../../public/images/SendImage.png";

const Contact = () => {
  return (
    <div className="bg-white min-h-screen py-20 px-4 md:px-10 relative">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-orange-500 mb-2">Contact Us</h2>
        <p className="text-gray-600 text-md">
          Any question or remarks? Just write us a message!
        </p>
      </div>
      <div className="absolute -top-0 -left-16 w-[120px] h-[120px] bg-orange-600 rounded-full  z-0" />
      <div className="absolute top-8 left-2 w-32 h-32 bg-[#FFEFD5] opacity-25 rounded-full z-0" />

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        <div className="relative bg-orange-600 text-white p-10 md:p-16 w-full lg:w-2/5 flex-shrink-0">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Contact Information</h3>
            <p className="text-orange-200 mb-10">
              Say something to start a live chat!
            </p>

            <div className="space-y-8 mb-16">
              <div className="flex items-center space-x-4">
                <FaPhoneAlt className="text-xl" />
                <div className="flex space-x-2 text-lg">
                  <a href="tel:9313407899" className="hover:underline">
                    9313407899
                  </a>
                  <span>/</span>
                  <a href="tel:9403892209" className="hover:underline">
                    9403892209
                  </a>
                </div>
              </div>

              <a
                href="mailto:customercare@neuvalifsciences.com"
                className="flex items-center space-x-4 hover:underline"
              >
                <FaEnvelope className="text-xl" />
                <span className="text-lg">
                  customercare@neuvalifsciences.com
                </span>
              </a>

              <div className="flex items-start space-x-4">
                <FaMapMarkerAlt className="text-xl mt-1" />
                <p className="text-lg">
                  #135, 4th Cross, Century Eden, SH 9, Bisuvannahalli,
                  Doddaballapur Main Road, Bengaluru, Karnataka - 561203
                </p>
              </div>
            </div>

            <div className="flex space-x-6 mt-16">
              <a href="#" className="text-white hover:text-gray-200">
                <FaInstagram className="text-3xl" />
              </a>
              <a href="#" className="text-white hover:text-gray-200">
                <FaFacebook className="text-3xl" />
              </a>
              <a href="#" className="text-white hover:text-gray-200">
                <FaLinkedin className="text-3xl" />
              </a>
              <a href="#" className="text-white hover:text-gray-200">
                <FaDiscord className="text-3xl" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 md:p-16 relative">
          <div className="absolute -bottom-5 right-[150px] ">
            <img src={ImageSend} alt="Send Image" className="w-36 h-36" />
          </div>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="flex flex-col">
              <label htmlFor="firstName" className="text-gray-600 ">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                placeholder="John "
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2 placeholder-transparent"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="lastName" className="text-gray-600 ">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                placeholder="Doe"
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="text-gray-600 ">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="example@gmail.com "
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2 placeholder-transparent"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="phone" className="text-gray-600 ">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="+91 012 3456 789"
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2"
              />
            </div>

            <div className="flex flex-col md:col-span-2">
              <label htmlFor="message" className="text-gray-600 ">
                Message
              </label>
              <textarea
                id="message"
                placeholder="Write your message.."
                rows="4"
                className="border-b border-gray-300 focus:outline-none h-16 focus:border-orange-500 py-2 resize-none placeholder-gray-400"
              ></textarea>
            </div>

            <div className="md:col-span-2 flex justify-end mt-6 relative">
              <button
                type="submit"
                className="bg-orange-500 text-white font-semibold py-3 px-12 rounded-lg shadow-lg hover:bg-orange-600 transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
