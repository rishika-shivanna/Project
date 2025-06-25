import React from 'react'
import BrainPuzzle from '/about_img1.png';
import HandsPuzzle from '/about_img2.png';

const About = () => {
  return (
    <>
    {/* <div className="h-screen bg-blue-300">
      <div className="mt-[10px] flex justify-center items-center h-full">
        <div className="text-2xl">About Us</div>
      </div>
      </div> */}

      <section className="bg-white py-16 px-6 md:px-20 text-black relative overflow-hidden">
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-12">
        ABOUT <span className="text-orange-500 font-bold">NEUVA LIFE SCIENCE</span>
      </h2>

      {/* Essence Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <img src={BrainPuzzle} alt="Brain Puzzle" className="w-60 md:w-72" />
        <div>
          <h3 className="text-orange-500 text-lg font-semibold mb-2">Our Essence</h3>
          <p className="text-gray-800 leading-relaxed">
            Inspired by the Spanish word for "a new beginning," Neuva embodies transformation and innovation in life sciences.
            With decades of expertise in formulating world-class products, we bring a fresh perspective to research and development,
            prioritizing scientific excellence and consumer experience.
          </p>
        </div>
      </div>

      {/* Commitment Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="text-orange-500 text-lg font-semibold mb-2">Our Commitment</h3>
          <p className="text-gray-800 leading-relaxed">
            At Neuva Lifesciences, we champion Cure, Care, and More……
            Our mission is to deliver innovative, human-centric solutions grounded in rigorous scientific research,
            evidence-based products, and an uncompromising commitment to safety.
          </p>
        </div>
        <img src={HandsPuzzle} alt="Hands Puzzle" className="w-60 md:w-72" />
      </div>
    </section>
    </> 
  )
}

export default About