import { useState } from "react";
import cerababy from "../../public/images/carasbar.png";
import vcoil from "../../public/images/vcoil.png";
import cerlo from "../../public/images/cerlo.png";
import Mbaby from "../../public/images/Mbaby.png";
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
      <div className="absolute top-[280px] left-[-7rem] w-80 h-80 bg-orange-400 rounded-full opacity-80 z-0"></div>
      <div className="absolute top-[500px] left-[-50px] w-56 h-56 bg-[#FFEFD5] rounded-full opacity-60 z-0"></div>

      <div className="relative z-10">
        <h2 className="text-center text-orange-600 text-4xl font-bold uppercase mb-2">
          Products at a Glance
        </h2>
        <p className="text-center text-blue-900 font-semibold text-2xl mb-12">
          Revolutionizing skin care for kids
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 ml-10px gap-0 justify-items-center px-52 py-10">
          {/* CERABAR Card */}
          <div
            className="bg-gradient-to-br from-[#fdf1c3] to-[#f3cd67] rounded-3xl p-6 shadow-lg w-[320px] relative cursor-pointer"
            onClick={() => setSelectedProduct("CERABAR")}
          >
            <h3 className="text-black text-3xl font-bold text-center mb-4 uppercase tracking-wide">
              CERABAR
            </h3>
            <p className="text-black text-2xl font-semibold leading-snug mb-6 text-center">
              Gentle Cleanser for
              <br />
              Sensitive Skin.
            </p>
            <img
              src={cerababy}
              alt="Cerabar"
              className="h-40 mt-16 mx-auto z-10 relative"
            />

            {/* Decorative Bubble Images - stacked vertically */}
            <img
              src={Bubblebig}
              alt="Decorative Bubble Big"
              className="absolute left-16 top-[150px] w-10 h-10 opacity-70 rounded-full bg-[#f3cd67] mix-blend-multiply"
            />
            <img
              src={Bubble}
              alt="Decorative Bubble Small"
              className="absolute left-16 top-[190px] w-4 h-4 opacity-70 rounded-full bg-[#f3cd67] mix-blend-multiply"
            />
          </div>
          {/* CERLO Card */}
          <div
            className="bg-gradient-to-br from-[#c1ecff] to-[#76cfff] rounded-3xl p-6 shadow-lg w-[320px] relative cursor-pointer"
            onClick={() => setSelectedProduct("CERLO")}
          >
            {" "}
            <h3 className="text-black text-3xl font-bold text-center mb-4 uppercase tracking-wide">
              CERLO
            </h3>
            <p className="text-black text-2xl font-semibold leading-snug mb-6 text-center">
              Baby Moisturising
              <br />
              cream and lotion
            </p>
            <img
              src={cerlo}
              alt="Cerlo"
              className="h-40 mt-[4rem] mx-auto z-10 relative"
            />
            <img
              src={Bubblebig}
              alt="Decorative Bubble Big"
              className="absolute left-16 top-[150px] w-10 h-10 opacity-70 rounded-full bg-blue-200 mix-blend-multiply"
            />
            <img
              src={Bubble}
              alt="Decorative Bubble Small"
              className="absolute left-16 top-[190px] w-4 h-4 opacity-70 rounded-full bg-blue-200 mix-blend-multiply"
            />
          </div>

          {/* VCOIL Card */}
          <div
            className="bg-gradient-to-br from-[#d9f8c1] to-[#a1e694] rounded-3xl p-6 shadow-lg w-[320px] relative cursor-pointer"
            onClick={() => setSelectedProduct("VCOIL")}
          >
            {" "}
            <h3 className="text-black text-3xl font-bold text-center mb-4 uppercase tracking-wide">
              VCOIL
            </h3>
            <p className="text-black text-2xl font-semibold leading-snug mb-6 text-center">
              Soothing baby massage oil for relaxation
            </p>
            <img
              src={vcoil}
              alt="Vcoil"
              className="h-40 mt-[4rem] mx-auto z-10 relative"
            />
            <img
              src={Bubblebig}
              alt="Decorative Bubble Big"
              className="absolute left-16 top-[150px] w-10 h-10 opacity-70 rounded-full bg-green-200 mix-blend-multiply"
            />
            <img
              src={Bubble}
              alt="Decorative Bubble Small"
              className="absolute left-16 top-[190px] w-4 h-4 opacity-70 rounded-full bg-green-200 mix-blend-multiply"
            />
          </div>
        </div>

        {/* Baby Images */}
        <div className="flex justify-center items-start gap-20 flex-wrap -mt-20">
          <div className="w-[36rem]">
            <img
              src={Mbaby}
              alt="Baby feeding"
              className="w-full h-[205px] mt-[29px] ml-[-350px] rounded-full object-scale-down"
            />
          </div>

          <div className="w-[20rem] mt-4">
            <img
              src={Baby}
              alt="Baby crawling"
              className="w-full h-[30rem] mt-[-145px] ml-[217px] rounded-full object-scale-down"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
