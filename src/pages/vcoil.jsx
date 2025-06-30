import React from "react";

import { useState } from "react";
import CerebarImage from "../../public/images/carasbar.png";
import Mini2 from "../../public/images/cerlo.png";
import VcoilImage from "../../public/images/vcoil.png";
import Maskgroup1 from "../../public/images/Maskgroup1.png";
import Maskgroup2 from "../../public/images/Maskgroup2.png";
import Maskgroup3 from "../../public/images/Maskgroup3.png";
import Maskgroup4 from "../../public/images/Maskgroup4.png";
import Maskgroup5 from "../../public/images/Maskgroup5.png";
import Maskgroup6 from "../../public/images/Maskgroup6.png";
import bubble from "../../public/images/bubblesmall.png";
import bubblebig from "../../public/images/bubblrbig.png";
import Cerlo from "./cerlo";
import Cerebar from "./cerebar";

const Vcoil = () => {
  const [selectedProduct, setSelectedProduct] = useState("cerebar");
  if (selectedProduct === "cerlo") return <Cerlo />;
  if (selectedProduct === "ceresbar") return <Cerebar />;

  const features = [
    {
      label: "Hypoallergenic",
      icon: <img src={Maskgroup1} alt="Hypoallergenic" className="w-12 h-12" />,
      key: "hypoallergenic",
    },
    {
      label: "Non-irritating",
      icon: <img src={Maskgroup2} alt="Non-irritating" className="w-12 h-12" />,
      key: "nonirritating",
    },
    {
      label: "Soap free",
      icon: <img src={Maskgroup3} alt="Soap free" className="w-12 h-12" />,
      key: "soapfree",
    },
    {
      label: "Paraben free",
      icon: <img src={Maskgroup4} alt="Paraben free" className="w-12 h-12" />,
      key: "parabenfree",
    },
    {
      label: "Mineral oil free",
      icon: (
        <img src={Maskgroup5} alt="Mineral oil free" className="w-12 h-12" />
      ),
      key: "mineraloilfree",
    },
    {
      label: "Dermatologist tested",
      icon: (
        <img
          src={Maskgroup6}
          alt="Dermatologist tested"
          className="w-12 h-12"
        />
      ),
      key: "dermatologist",
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#ffffff] overflow-hidden py-14 px-6 md:px-20 flex flex-col lg:flex-row items-center justify-between">
      <div className="absolute left-0 top-0 h-full w-[900px] z-0 pointer-events-none">
        <svg
          viewBox="0 0 600 900"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <clipPath id="shapeClip">
              <path d="M600,0 Q450,450 600,900 L0,900 L0,0 Z" />
            </clipPath>
          </defs>

          <image href={bubblebig} x="100" y="200" width="300" height="300" />
          <image href={bubble} x="150" y="500" width="50" height="50" />

          <path
            d="M600,0 Q450,450 600,900 L0,900 L0,0 Z"
            fill="#27d305"
            fillOpacity="0.3"
          />
        </svg>
      </div>
      <div className="z-10 flex-1 max-w-2xl">
        <p className="text-[#f97316] font-bold text-4xl mb-[40px]">
          FEATURED BABY Products
        </p>
        <h1 className="text-2xl md:text-5xl font-extrabold text-[#004aad] mb-10 leading-{65px}">
          Revolutionizing <br />
          <span className="text-[#003180] ">skin care for kids</span>
        </h1>
        <p className="text-gray-800 text-lg font-semibold   leading-relaxed">
          VCOIL is a blend of e100% essential natural oils. VCOIL contains
          Virgin Coconut oil, Argan oil and Shea butter. VCOIL is paraben free,
          Fragrance free, Chemical free and preservative free.
        </p>

        <div className="grid grid-cols-3 mb-5  mt-10  gap-y-8 gap-x-8">
          {features.map((feature) => (
            <div
              key={feature.key}
              className="flex flex-row gap-2 items-center justify-center"
            >
              {feature.icon}
              <span className=" text-base text-[#0057b8] font-medium">
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="z-10 flex-1 flex flex-col items-center relative mt-10 lg:mt-0 justify-center w-full">
        <div className="absolute right-40 top-10 w-[450px] h-[400px] bg-green-300 rounded-full opacity-50 blur-2xl z-0"></div>

        <div className="flex flex-row items-center justify-center w-full relative min-h-[340px]">
          <div className="flex flex-col items-end mr-[40px]">
            <h2 className="text-6xl font-extrabold text-gray-800 mr-36 mb-8 text-center">
              VCOIL
            </h2>
            <img
              src={VcoilImage}
              alt="Cerebar product"
              className="w-[220px] h-auto ml-40 object-contain z-10 mb-10"
            />
          </div>
          <div className="flex flex-col justify-center items-start">
            <p className="text-3xl font-bold text-gray-800 z-10 text-left leading-snug whitespace-pre-line">
              Baby{"\n"}
              soothing{"\n"}
              massage oil
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-2 right-2 flex gap-2 z-10">
        {/* CERLO Mini Card */}
        <div
          onClick={() => setSelectedProduct("cerlo")}
          className="cursor-pointer bg-gradient-to-br from-[#c1ecff] to-[#76cfff] rounded-xl p-2 shadow-md w-[140px] h-[200px] relative overflow-hidden"
        >
          <h3 className="text-black text-xs font-bold text-center mb-1 uppercase tracking-wide">
            CERLO
          </h3>
          <p className="text-black text-[10px] font-medium leading-tight mb-2 text-center">
            Baby Moisturising <br />
            cream and lotion
          </p>
          <div className="relative w-full h-16 flex justify-center items-start mb-2">
            <div className="relative w-full -ml-12 h-24 mb-2">
              <img
                src={bubblebig}
                alt="Bubble Big"
                className="absolute left-10 top-[10px] w-8 h-8 opacity-70 rounded-full bg-blue-300 mix-blend-multiply"
              />
              <img
                src={bubble}
                alt="Bubble Small"
                className="absolute left-10 top-[45px] w-4 h-4 opacity-70 rounded-full bg-blue-300 mix-blend-multiply"
              />
            </div>
          </div>
          <img
            src={Mini2}
            alt="Cerlo"
            className="h-20 -mt-7 mx-auto z-10 relative"
          />
        </div>

        {/* Cerebar Mini Card */}
        <div
          onClick={() => setSelectedProduct("ceresbar")}
          className="cursor-pointer bg-gradient-to-br from-[#F5D27E] to-[#F5D27E] rounded-xl p-2 shadow-md w-[140px] h-[200px] relative overflow-hidden"
        >
          <h3 className="text-black text-xs font-bold text-center mb-1 uppercase tracking-wide">
            CEREBAR
          </h3>
          <p className="text-black text-[10px] font-medium leading-tight mb-2 text-center">
            Gentle Cleanser for
            <br />
            Sensitive Skin.
          </p>

          {/* Bubble decorations above the image */}
          <div className="relative w-full h-16 flex justify-center items-start mb-2">
            <div className="relative w-full -ml-10 h-24 -mt-3">
              <img
                src={bubblebig}
                alt="Bubble Big"
                className="absolute left-10 top-[10px] w-8 h-8 opacity-70 rounded-full bg-[#F5D27E] mix-blend-multiply"
              />
              <img
                src={bubble}
                alt="Bubble Small"
                className="absolute left-10 top-[45px] w-4 h-4 opacity-70 rounded-full bg-[#F5D27E] mix-blend-multiply"
              />
            </div>
          </div>
          <img
            src={CerebarImage}
            alt="Ceresbar"
            className="h-20 -mt-7 mx-auto z-10 relative"
          />
        </div>
      </div>
    </div>
  );
};

export default Vcoil;
