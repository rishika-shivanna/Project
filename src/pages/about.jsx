import React from "react";
import BrainPuzzle from "/about_img1.png";
import HandsPuzzle from "/about_img2.png";
import MissionImg from "/about_img3.png";
import Vision from "/about_img4.png";

import CardBg1 from "/Subtract_img.png";

import BgTopRight from "/about_bg1.png";
import BgBottomCenter from "/about_bg6.png";
import BgLeftCenter from "/about_bg3.png";
import BgLeftEnd from "/about_bg4.png";
import BgRightEnd from "/about_bg5.png";

import Badge1 from "/badge_1.png";
import Badge2 from "/badge_2.png";
import Badge3 from "/badge_3.png";
import Badge4 from "/badge_4.png";

import ValIcon1 from "/val_icon1.png";
import ValIcon2 from "/val_icon2.png";
import ValIcon3 from "/val_icon3.png";
import ValIcon4 from "/val_icon4.png";

import EllipseBg1 from "/Ellipse_bg1.png";
import EllipseBg2 from "/Ellipse_bg2.png";
import EllipseBg3 from "/Ellipse_bg3.png";
import EllipseBg4 from "/Ellipse_bg4.png";

const imageMap = {
  cardBG1: Badge1,
  cardBG2: Badge2,
  cardBG3: Badge3,
  cardBG4: Badge4,
  Icon1: ValIcon1,
  Icon2: ValIcon2,
  Icon3: ValIcon3,
  Icon4: ValIcon4,
  Bg_img1: EllipseBg1,
  Bg_img2: EllipseBg2,
  Bg_img3: EllipseBg3,
  Bg_img4: EllipseBg4,
};

const values = [
  {
    src: "cardBG1",
    src2: "Icon1",
    src3: "Bg_img1",
    id: "01",
    title: "Integrity",
    description:
      "We adhere rigorously to global regulations, quality standards, and ethical practices."
  },
  {
    src: "cardBG2",
    src2: "Icon2",
    src3: "Bg_img2",
    id: "02",
    title: "Innovation",
    description:
      "Pioneering research-driven, world-class solutions—first of their kind in India."
  },
  {
    src: "cardBG3",
    src2: "Icon3",
    src3: "Bg_img3",
    id: "03",
    title: "Safety First",
    description:
      "Every formulation prioritizes proven safety and mindful ingredient selection."
  },
  {
    src: "cardBG4",
    src2: "Icon4",
    src3: "Bg_img4",
    id: "04",
    title: "Purpose Driven",
    description:
      "We unite sciences and compassion to foster well-being and peace of mind."
  },
];

const About = () => {
  return (
    <>
      <section className="bg-white py-16 px-6 md:px-20 text-black relative overflow-hidden mt-5 md:-mt-16">
        <img
          src={BgTopRight}
          alt="Top Right Decor"
          className="absolute top-24 right-0 w-32 md:w-52 opacity-80 pointer-events-none z-0"
        />
        <img
          src={BgBottomCenter}
          alt="Bottom Center Decor"
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-40 md:w-96 opacity-80 pointer-events-none z-0"
        />
        <img
          src={BgLeftCenter}
          alt="Left Center Decor"
          className="absolute top-60 left-0 transform -translate-y-1/2 w-32 md:w-72 opacity-80 pointer-events-none z-0"
        />
        <img
          src={BgLeftEnd}
          alt="Left End Decor"
          className="absolute top-1/3 left-0 transform -translate-y-1/2 w-32 md:w-60 opacity-80 pointer-events-none z-0"
        />
        <img
          src={BgRightEnd}
          alt="Right End Decor"
          className="absolute bottom-64 right-0 transform -translate-y-1/2 w-32 md:w-44 opacity-80 pointer-events-none z-0"
        />

        <h2 className="text-center text-2xl md:text-4xl font-semibold mb-12">
          ABOUT{" "}
          <span className="text-orange-500 font-bold">NEUVA LIFE SCIENCES</span>
        </h2>

        {/* Essence Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <img src={BrainPuzzle} alt="Brain Puzzle" className="w-60 md:w-96" />
          <div>
            <h3 className="text-orange-500 text-2xl font-semibold mb-2">
              Our Essence
            </h3>
            <p className="text-gray-800 leading-relaxed text-2xl">
              Inspired by the Spanish word for "a new beginning," Neuva embodies
              transformation and innovation in life sciences. With decades of
              expertise in formulating world-class products, we bring a fresh
              perspective to research and development, prioritizing scientific
              excellence and consumer experience.
            </p>
          </div>
        </div>

        {/* Commitment Section */}
        <div className="flex flex-col-reverse md:flex-row mb-16 items-center justify-between gap-8">
          <div>
            <h3 className="text-orange-500 text-2xl font-semibold mb-2">
              Our Commitment
            </h3>
            <p className="text-gray-800 leading-relaxed text-2xl">
              At Neuva Lifesciences, we champion Cure, Care, and More…… Our
              mission is to deliver innovative, human-centric solutions grounded
              in rigorous scientific research, evidence-based products, and an
              uncompromising commitment to safety.
            </p>
          </div>
          <img src={HandsPuzzle} alt="Hands Puzzle" className="w-60 md:w-96" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <img src={MissionImg} alt="Brain Puzzle" className="w-60 md:w-96" />
          <div>
            <h3 className="text-orange-500 text-2xl font-semibold mb-2">
              Mission: Safe and Effective Skincare for Babies and Adults
            </h3>
            <p className="text-gray-800 leading-relaxed text-2xl">
              As a science-driven organization, we specialize in developing
              gentle, transformative skincare for infants. We recognize the
              delicate nature of newborn skin and dedicate ourselves to creating
              mild, non-irritating formulations that address common concerns
              like dryness, chapping, itch, rash and infection . Every product
              is designed to nurture, protect, and support healthy skin
              development.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-orange-500 text-2xl font-semibold mb-2">
              Vision: Tailored Solutions for All
            </h3>
            <p className="text-gray-800 leading-relaxed text-2xl">
              We envision a future where skincare is personalized for every age
              and skin type. Our goal is to pioneer customized solutions that
              evolve with individual needs, ensuring optimal care across all
              stages of life from Paediatrics to Geriatrics.
            </p>
          </div>
          <img src={Vision} alt="Hands Puzzle" className="w-60 md:w-96" />
        </div>
      </section>
      <section className="bg-gray-100 py-16 px-6 md:px-20 md:h-screen text-center relative">
        <h2 className="text-2xl md:text-4xl font-bold mb-12">
          OUR <span className="text-orange-500">VALUES</span>
        </h2>

        <img src="/about_bg6.png" alt="Background" className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-40 md:w-96 opacity-80 pointer-events-none z-10" />

        <img src="/about_bg7.png" alt="Background" className="absolute bottom-90 left-36 transform -translate-x-1/2 w-40 md:w-72 opacity-80 pointer-events-none z-0" />

        <img src="/about_bg8.png" alt="Background" className="absolute top-24 -right-40 transform -translate-x-1/2 w-40 md:w-80 opacity-80 pointer-events-none z-0" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col items-center text-center"
            >
              {/* Card Background */}
              <img
                src={CardBg1}
                alt="card"
                className="w-full max-w-[230px] md:max-w-[250px] z-10"
              />

              {/* Icon with Circle Background */}
              <div className="absolute top-10 z-0">
                <img
                  src={imageMap[item.src3]}
                  alt="circle"
                  className="w-40 h-40 mx-auto"
                />
                <div
                  className={`absolute top-1/2 left-1/2 transform bg-white -translate-x-1/2 -translate-y-1/2 ${item.accent} w-32 h-32 rounded-full flex items-center justify-center`}
                >
                  <div className="">
                    <img
                    src={imageMap[item.src2]}
                    alt={item.title}
                    className="w-24 h-24"
                  />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="absolute top-[220px] px-4 z-10 w-full max-w-[230px] md:max-w-[250px]">
                <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-gray-700 text-lg">{item.description}</p>
              </div>

              {/* Number Badge */}
              <div className="absolute bottom-16 z-0 transform translate-y-1/2">
                <img
                  src={imageMap[item.src]}
                  alt="badge"
                  className="w-56 h-40 mx-auto"
                />
                {/* <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white font-bold text-sm z-40">
                  {item.id}
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;
