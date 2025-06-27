import { useState } from "react";
import { FaPlayCircle, FaStar } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import BlogBg1 from "/blog_bg1.png";
import BlogBg2 from "/about_bg3.png";
import BlogBg3 from "/about_bg4.png";
import BlogBg4 from "/about_bg7.png";
import BlogBg5 from "/about_bg8.png";
import BlogBg6 from "/about_bg6.png";

const testimonials = [
  {
    name: "Rohit Lenka",
    location: "Bengaluru",
    image: "/Review_img1.png",
    message:
      "Lorem ipsum dolor sit amet. Sed autem voluptates ea aspernatur vitae non ipsum aliquam ut quaerat nulla et nostrum mollitia.",
  },
  {
    name: "Rohit Lenka",
    location: "Bengaluru",
    image: "/Review_img2.png",
    message:
      "Lorem ipsum dolor sit amet. Sed autem voluptates ea aspernatur vitae non ipsum aliquam ut quaerat nulla et nostrum mollitia.",
  },
  {
    name: "Rohit Lenka",
    location: "Bengaluru",
    image: "/Review_img3.png",
    message:
      "Lorem ipsum dolor sit amet. Sed autem voluptates ea aspernatur vitae non ipsum aliquam ut quaerat nulla et nostrum mollitia.",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () =>
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const text = "TRUSTED BY PARENTS, BACKED BY SCIENCE";

  return (
    <div className="bg-white text-black py-12 px-6 md:px-20">
      <img
        src={BlogBg1}
        alt="Blog Background 1"
        className="absolute bottom-96 right-0 w-32 md:w-52 opacity-80 pointer-events-none z-0"
      />
      <img
        src={BlogBg2}
        alt="Blog Background 2"
        className="absolute top-1/3 left-0 w-32 md:w-52 opacity-80 pointer-events-none z-0"
      />
      <img
        src={BlogBg3}
        alt="Blog Background 3"
        className="absolute top-10 left-0 w-32 md:w-52 opacity-80 pointer-events-none z-0"
      />
      <img
        src={BlogBg4}
        alt="Blog Background 4"
        className="absolute bottom-1/3 left-0 w-32 md:w-64 opacity-80 pointer-events-none z-0"
      />
      <img
        src={BlogBg5}
        alt="Blog Background 5"
        className="absolute top-72 right-0 w-32 md:w-96 opacity-80 pointer-events-none z-0"
      />
      <img
        src={BlogBg6}
        alt="Blog Background 6"
        className="absolute bottom-10 left-8 w-32 md:w-96 opacity-80 pointer-events-none z-0"
      />
      <h2 className="text-center text-3xl md:text-4xl font-bold text-orange-500 mb-2">
        TESTIMONIALS
      </h2>
      <p className="text-center text-lg md:text-xl text-gray-700 mb-10">
        FROM CONCERN TO CONFIDENCE—HEAR THEIR SKINCARE STORIES
      </p>

      <div className="mb-16">
        <div className="relative border rounded-md overflow-hidden mx-auto">
          <img
            src="/Thumbnail.png"
            alt="Video thumbnail"
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <button className="text-white text-5xl hover:scale-110 transition-transform">
              <FaPlayCircle />
            </button>
          </div>
          <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-semibold text-lg">
            WATCH REAL STORIES
          </p>
        </div>
      </div>

      <div className="bg-blue-900 text-white py-12 px-4 rounded-lg relative">
        <div className="grid md:grid-cols-4 gap-6 items-start">
          <div className="md:col-span-1">
            <p className="text-orange-500 text-6xl leading-none font-serif">
              “
            </p>
            <p className="text-white font-bold text-3xl ml-6 -mt-6">{text}</p>
            <p className="mt-3 text-base text-gray-200 ml-6">
              REAL STORIES FROM FAMILIES WHO CHOSE BETTER CARE FOR DELICATE SKIN
            </p>
            <p className="text-orange-500 text-6xl rotate-180 leading-none font-serif -mt-8">
              “
            </p>
          </div>

          {testimonials.slice(current, current + 3).map((t, idx) => (
            <div
              key={idx}
              className="bg-white text-black p-3 rounded-lg shadow-md"
            >
              <div className="relative w-full h-32 mb-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover rounded-md"
                />
                <img
                  src="/comma_img.png"
                  alt="Overlay"
                  className="absolute left-2 transform -translate-y-1/2 w-8 h-8 rounded-full shadow-lg"
                />
              </div>

              <div className="flex items-center gap-2 text-orange-500 mb-2">
                <p className="text-sm mt-3 font-semibold text-gray-800">
                  {t.message}
                </p>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div>
                  <div className="mt-3 text-sm text-gray-700 font-semibold">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500">{t.location}</div>
                </div>

                <div className="flex ml-7 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-8 gap-4">
          <button
            onClick={prev}
            className="bg-black text-white p-2 rounded hover:bg-gray-700"
          >
            <MdKeyboardArrowLeft size={24} />
          </button>
          <button
            onClick={next}
            className="bg-black text-white p-2 rounded hover:bg-gray-700"
          >
            <MdKeyboardArrowRight size={24} />
          </button>

          <div className="flex items-center gap-2 ml-6">
            {testimonials.map((_, idx) => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full ${
                  idx === current ? "bg-orange-400" : "bg-white"
                } transition-all`}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
