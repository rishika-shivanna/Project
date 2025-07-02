import React, { useRef } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook
} from "react-icons/fa";
import ImageSend from "../../public/images/SendImage.png";
import { sendContactEmail } from "../services/email";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Contact = () => {
  const formRef = useRef();

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  const form = formRef.current;
  const data = {
    firstName: form.firstName.value,
    lastName: form.lastName.value,
    email: form.email.value,
    phone: form.phone.value,
    message: form.message.value,
    fullName: `${form.firstName.value} ${form.lastName.value}`,
    submittedAt: new Date().toLocaleString()
  };

  try {
    await sendContactEmail(data); 
    toast.success("Message sent successfully!", );
    form.reset(); 
  } catch (err) {
    toast.error("Error sending email:", err);
    alert("Failed to send message.");
  }
};


  return (
    <div className="bg-white min-h-screen py-20 px-4 md:px-10 relative">
    <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-orange-500 mb-2">Contact Us</h2>
        <p className="text-gray-600 text-md">
          Any question or remarks? Just write us a message!
        </p>
      </div>

      <div className="absolute -top-0 -left-16 w-[120px] h-[120px] bg-orange-600 rounded-full  z-0" />
      <div className="absolute top-8 left-2 w-32 h-32 bg-[#FFEFD5] opacity-25 rounded-full z-0" />

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        {/* Left Contact Info */}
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
                  <a href="tel:9313407899" className="hover:underline">9313407899</a>
                  <span>/</span>
                  <a href="tel:9403892209" className="hover:underline">9403892209</a>
                </div>
              </div>
              <a
                href="mailto:customercare@neuvalifesciences.com"
                className="flex items-center space-x-4 hover:underline"
              >
                <FaEnvelope className="text-xl" />
                <span className="text-lg">customercare@neuvalifesciences.com</span>
              </a>
              <div className="flex items-start space-x-4">
                <FaMapMarkerAlt className="text-xl mt-1" />
                <p className="text-lg">
                  #135, 4th Cross, Century Eden, SH 9,<br/> Bisuvannahalli,
                  Doddaballapur Main <br/> Road, Bengaluru, Karnataka - 561203
                </p>
              </div>
            </div>
            <div className="flex space-x-2 ml-28 mt-16">
              <a href="https://www.instagram.com/neuva_life_sciences/?igsh=cDczZW11eTRnMGpo#" className="text-white hover:text-gray-200">
                <FaInstagram className="text-3xl" />
              </a>
              <a href="https://www.facebook.com/share/1BojxkF1VA/" className="text-white hover:text-gray-200">
                <FaFacebook className="text-3xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="flex-1 p-4 md:p-16 relative">
          <div className="absolute -bottom-5 right-[150px] ">
            <img src={ImageSend} alt="Send Image" className="w-36 h-36" />
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="flex flex-col">
              <label htmlFor="firstName" className="text-gray-600">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="John"
                required
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="lastName" className="text-gray-600">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Doe"
                required
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="text-gray-600">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="example@gmail.com"
                required
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="phone" className="text-gray-600">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 012 3456 789"
                className="border-b border-gray-300 focus:outline-none focus:border-orange-500 py-2"
              />
            </div>

            <div className="flex flex-col md:col-span-2">
              <label htmlFor="message" className="text-gray-600">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message.."
                rows="4"
                required
                className="border-b border-gray-300 focus:outline-none h-16 focus:border-orange-500 py-2 resize-none placeholder-gray-400"
              ></textarea>
            </div>

            <input type="hidden" name="title" value="Website Contact Form" />
            <input type="hidden" name="name" value="" />
            <input type="hidden" name="time" value={new Date().toLocaleString()} />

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
