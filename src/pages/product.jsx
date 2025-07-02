import { useState } from "react";
import cerababy from "../../public/images/carasbar.png";
import vcoil from "../../public/images/vcoil.png";
import cerlo from "../../public/images/cerlo.png";
import Mother from "../../public/images/MBaby.png";
import Baby from "../../public/images/Baby.png";
import Cerebar from "./cerebar";
import Vcoil from "./vcoil";
import Cerlo from "./cerlo";
import Bubblebig from "../../public/images/bubblrbig.png";
import Bubble from "../../public/images/bubblesmall.png";

const Product = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (selectedProduct === "CERABAR") {
    return (
      <div className="w-full h-screen bg-white">
        <Cerebar />
      </div>
    );
  }

  if (selectedProduct === "CERLO") {
    return (
      <div className="w-full h-screen bg-white">
        <Cerlo />
      </div>
    );
  }

  if (selectedProduct === "VCOIL") {
    return (
      <div className="w-full h-screen bg-white">
        <Vcoil />
      </div>
    );
  }

  return (
    <div className="relative bg-white py-16 px-6 md:px-20 overflow-hidden">
      {/* Background Bubbles */}
      <div className="absolute top-[65px] right-[-1rem] w-64 h-64 bg-orange-600 rounded-full opacity-90 z-0"></div>
      <div className="absolute top-[200px] right-[145px] w-40 h-40 bg-[#FCEBD4] rounded-full opacity-70 z-0"></div>
      <div className="absolute top-[280px] left-[-7rem] w-80 h-80 bg-orange-600 rounded-full opacity-80 z-0"></div>
      <div className="absolute top-[500px] left-[-50px] w-56 h-56 bg-[#FFEFD5] rounded-full opacity-60 z-0"></div>

      <div className="relative z-10">
        <h2 className="text-center text-orange-600 text-3xl md:text-4xl font-bold uppercase mb-2">
          Products at a Glance
        </h2>
        <p className="text-center text-blue-900 font-semibold text-xl md:text-2xl mb-12">
          Revolutionizing skin care for kids
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center px-4 md:px-20 py-10">
          <div
            className="bg-gradient-to-br from-[#fdf1c3] to-[#f3cd67] rounded-3xl p-4 shadow-lg w-full max-w-[90%] md:max-w-[320px] relative cursor-pointer"
            onClick={() => setSelectedProduct("CERABAR")}
          >
            <h3 className="text-black text-xl md:text-3xl font-bold text-center mb-2 md:mb-4 uppercase tracking-wide">
              CERABAR
            </h3>
            <p className="text-black text-sm md:text-xl font-semibold leading-snug mb-4 md:mb-6 text-center">
              Baby Moisturising <br /> Bathing Bar.
            </p>
            <img
              src={cerababy}
              alt="Cerabar"
              className="h-28 md:h-40 mt-4 md:mt-16 mx-auto z-10 relative"
            />
            <img
              src={Bubblebig}
              className="absolute left-8 top-[140px] w-6 h-6 md:w-10 md:h-10 opacity-70 rounded-full bg-[#f3cd67] mix-blend-multiply"
              alt=""
            />
            <img
              src={Bubble}
              className="absolute left-8 top-[170px] w-3 h-3 md:w-4 md:h-4 opacity-70 rounded-full bg-[#f3cd67] mix-blend-multiply"
              alt=""
            />
          </div>

          <div
            className="bg-gradient-to-br from-[#c1ecff] to-[#76cfff] rounded-3xl p-4 shadow-lg w-full max-w-[90%] md:max-w-[320px] relative cursor-pointer"
            onClick={() => setSelectedProduct("CERLO")}
          >
            <h3 className="text-black text-xl md:text-3xl font-bold text-center mb-2 md:mb-4 uppercase tracking-wide">
              CERLO
            </h3>
            <p className="text-black text-sm md:text-xl font-semibold leading-snug mb-4 md:mb-6 text-center">
              Baby Moisturising <br /> cream and lotion.
            </p>

            <img
              src={cerlo}
              alt="Cerlo"
              className="h-28 md:h-40 mt-4 md:mt-16 mx-auto z-10 relative"
            />
            <img
              src={Bubblebig}
              className="absolute left-8 top-[140px] w-6 h-6 md:w-10 md:h-10 opacity-70 rounded-full bg-blue-200 mix-blend-multiply"
              alt=""
            />
            <img
              src={Bubble}
              className="absolute left-8 top-[170px] w-3 h-3 md:w-4 md:h-4 opacity-70 rounded-full bg-blue-200 mix-blend-multiply"
              alt=""
            />
          </div>

          <div
            className="bg-gradient-to-br from-[#d9f8c1] to-[#a1e694] rounded-3xl p-4 shadow-lg w-full max-w-[90%] md:max-w-[320px] relative cursor-pointer"
            onClick={() => setSelectedProduct("VCOIL")}
          >
            <h3 className="text-black text-xl md:text-3xl font-bold text-center mb-2 md:mb-4 uppercase tracking-wide">
              VCOIL
            </h3>
            <p className="text-black text-sm md:text-xl font-semibold leading-snug mb-4 md:mb-6 text-center">
              Soothing baby massage oil <br /> for relaxation
            </p>
            <img
              src={vcoil}
              alt="Vcoil"
              className="h-28 md:h-40 mt-4 md:mt-16 mx-auto z-10 relative"
            />
            <img
              src={Bubblebig}
              className="absolute left-8 top-[140px] w-6 h-6 md:w-10 md:h-10 opacity-70 rounded-full bg-green-200 mix-blend-multiply"
              alt=""
            />
            <img
              src={Bubble}
              className="absolute left-8 top-[170px] w-3 h-3 md:w-4 md:h-4 opacity-70 rounded-full bg-green-200 mix-blend-multiply"
              alt=""
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20 mt-10 md:-mt-20">
          <div className="w-full md:w-[36rem] flex justify-center md:justify-end">
            <img
              src={Mother}
              alt="Baby feeding"
              className="w-[70%] md:w-full h-auto rounded-full object-scale-down"
            />
          </div>

          <div className="w-full md:w-[20rem] flex justify-center md:justify-start mt-[-40px] md:mt-4">
            <img
              src={Baby}
              alt="Baby crawling"
              className="w-[70%] md:w-full h-auto rounded-full object-scale-down"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
