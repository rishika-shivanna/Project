/* eslint-disable no-unused-vars */
import Baby1 from "../../public/images/Baby1.png";
import Baby2 from "../../public/images/Baby2.jpg";
import Baby3 from "../../public/images/Baby3.png";
import Baby4 from "../../public/images/Baby4.png";
import Baby5 from "../../public/images/Baby5.png";
import Baby6 from "../../public/images/Baby6.jpg";
import Baby7 from "../../public/images/Baby7.png";
import Baby8 from "../../public/images/Baby8.jpg";
import Baby9 from "../../public/images/Baby9.jpg";
import Baby10 from "../../public/images/Baby10.jpg";
import Baby11 from "../../public/images/Baby11.jpg";
import Baby12 from "../../public/images/Baby12.jpg";

import { motion } from "framer-motion";

 const HexImage = ({ src, top, right, delay, size = "small" }) => {
    const dimension =
      size === "large" ? "w-[190px] h-[190px]" : "w-[140px] h-[140px]";
    return (
      <motion.div
        className={`absolute ${dimension} border-[3px] border-[#FF6600] bg-[#FF6600]`} // 👈 set background to orange
        style={{
          top: `${top}px`,
          right: `${right}px`,
          clipPath:
            "polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%)",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.8] }}
        transition={{
          delay,
          duration: 5,
          repeat: Infinity,
          repeatType: "loop",
          repeatDelay: 2,
          ease: "easeInOut",
        }}
      >
        <img
          src={src}
          alt="baby"
          className="w-full h-full object-cover"
          style={{ clipPath: "inherit" }} 
        />
      </motion.div>
    );
  };
const Gallery = () => {
 

  return (
    <div className="relative w-full min-h-[105vh] bg-white overflow-hidden">
      <div className="absolute -top-12 left-[-64px] w-60 h-60 bg-[#FFF1E6] rounded-full" />
      <div className="absolute top-[64px] left-[-105px] w-60 h-60 bg-[#FFF1E6] rounded-full" />
      <div className="absolute top-[-128px] left-[96px] w-60 h-60 bg-[#FFF1E6] rounded-full" />
      <div className="absolute top-[208px] right-[-176px] w-64 h-64 bg-[#FFF1E6] rounded-full" />
      <div className="absolute top-[96px] right-[-48px] w-[272px] h-[272px] bg-[#FFF1E6] rounded-full" />
      <div className="absolute top-[96px] right-[120px] w-[246px] h-[246px] bg-[#FFF1E6] rounded-full" />
      <div className="absolute bottom-[-35px] left-1/2 -translate-x-1/2 w-[176px] h-[176px] bg-[#FFF1E6] rounded-full" />
      <div className="absolute bottom-[-80px] left-[35%] w-48 h-48 bg-[#FFF1E6] rounded-full" />
      <div className="absolute bottom-[48px] left-[780px] w-[160px] h-[160px] bg-[#FFF1E6] rounded-full" />
      <div className="absolute bottom-[-64px] right-[-64px] w-32 h-32 bg-orange-600 rounded-full z-0" />
      <div className="absolute bottom-0 right-0 w-[120px] h-[120px] bg-[#FFEFD5] rounded-full opacity-40 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
        <div className="space-y-6 md:space-y-8 ml-20 lg:w-1/2">
          <h2 className="text-8xl ml-[-110px] mt-[80px] sm:text-4xl lg:text-6xl font-extrabold text-orange-600">
            FUTURE STARS
          </h2>

          <p className="text-2xl sm:text-3xl ml-[-105px] font-semibold text-blue-700 leading-[60px]">
            BECAUSE BABY SKIN IS MORE <br />
            THAN <span className="text-orange-600">
              {" "}
              BEAUTIFUL{" "}
            </span>—IT&apos;S <br />
            DELICATE, SENSITIVE, AND <br />
            <span className="text-orange-600">WORTH PROTECTING</span>
          </p>

          <p className="text-xl ml-[-105px] text-gray-500">
            Here’s a little peek into the joy, care, and science that inspire
            <br />
            everything we do.
          </p>

          <button className="inline-flex items-center -ml-24 px-6 py-2 border font-medium border-orange-600 border-3xl text-orange-600 rounded-md transition">
            SEE THE SCIENCE BEHIND THE CARE
            <div className="bg-gray-200 rounded-full p-1 ml-2 inline-flex items-center justify-center">
              <svg
                className="w-5 h-5 text-orange-600"
                fill="orange"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 20 20"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 12h12m0 0l-4-4m4 4l-4 4"
                />
              </svg>
            </div>
          </button>
        </div>
      </div>
      <div className="absolute top-[50px] right-[140px] w-[600px] h-[600px]">
        {[
          {
            src: Baby1,
            top: -20,
            left: 20,
            right: 90,
            delay: 0,
            size: "large",
          },
          { src: Baby2, top: 100, right: 0, delay: 0.2, size: "small" },
          { src: Baby3, top: 60, right: 245, delay: 0.4, size: "large" },
          { src: Baby4, top: 150, right: 100, delay: 0.6, size: "large" },
          { src: Baby5, top: 280, right: -30, delay: 0.8, size: "large" },
          { src: Baby6, top: 240, right: 300, delay: 1, size: "small" },
          { src: Baby11, top: 160, right: 400, delay: 1.0, size: "small" },
          { src: Baby7, top: 320, right: 160, delay: 1.2, size: "large" },
          { src: Baby8, top: 480, right: 80, delay: 1.4, size: "small" },
          { src: Baby9, top: 370, right: 340, delay: 1.6, size: "large" },
          { src: Baby10, top: 500, right: 215, delay: 1.8, size: "large" },
          { src: Baby12, top: 500, right: -90, delay: 2.2, size: "large" },
        ].map((item, i) => (
          <HexImage
            key={i}
            src={item.src}
            top={item.top}
            right={item.right}
            delay={item.delay}
            size={item.size}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
