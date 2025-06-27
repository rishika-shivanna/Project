import React from "react";
import Testimonials from "./testimonials";

const Blog = () => {
  return (
    <div className="min-h-screen bg-white text-black px-6 md:px-20 py-16 relative">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-4xl font-bold leading-tight">
          YOUR BABY’S SKIN IS SPEAKING—
          <span className="text-orange-500">ARE YOU LISTENING?</span>
        </h1>
        <p className="mt-4 text-gray-700 text-lg md:text-xl">
          DISCOVER WHAT DELICATE SKIN REALLY NEEDS, BACKED BY SCIENCE
        </p>
      </div>

      {/* Blog Section */}
      <div className="">
        <h2 className="text-xl font-semibold mb-6">Recent Blog Posts</h2>

        {/* Blog Post 1 */}
        <div className="mb-10">
          <div className="flex items-center mb-6">
            <h3 className="text-3xl font-bold mb-2">
            Why Neuva Lifesciences ?
          </h3>

          <p className="text-right text-sm text-gray-600 ml-auto w-fit">
            <span className="font-semibold">Rohit Lenka</span> • UI/UX Designer
            <br />
            16 June 2025
          </p>
          </div>
          <p className="text-gray-700 leading-relaxed text-xl text-justify">
            We believe in Science-First Pediatric Skin care. In a country as
            diverse and dynamic as India, one thing remains constant—parents
            want the best for their children. Yet, when it comes to skincare for
            babies and young children, the market is surprisingly underdeveloped
            and often misled by trends rather than science. Despite the growing
            awareness around skincare, most products are still designed for
            adult skin—leaving children’s unique dermatological needs largely
            unmet.
          </p>
        </div>

        {/* Blog Post 2 */}
        <div className="mb-10">

          <div className="flex items-center mb-6">
            <h3 className="text-3xl font-bold mb-2">
           Why Pediatric Skin Needs Special Care
          </h3>

          <p className="text-right text-sm text-gray-600 ml-auto w-fit">
            <span className="font-semibold">Rohit Lenka</span> • UI/UX Designer
            <br />
            16 June 2025
          </p>
          </div>
          <p className="text-gray-700 leading-relaxed text-xl text-justify">
            Children’s skin is not just a smaller version of adult skin. It’s
            thinner, more permeable, and more prone to irritation and infection.
            According to pediatric dermatologists, the skin barrier in infants
            is still developing, making it more susceptible to allergens,
            pollutants, and harsh chemicals.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex items-center mb-6">
            <h3 className="text-3xl font-bold mb-2">
            The Neuva Approach: Science Over Sensationalism
          </h3>

          <p className="text-right text-sm text-gray-600 ml-auto w-fit">
            <span className="font-semibold">Rohit Lenka</span> • UI/UX Designer
            <br />
            16 June 2025
          </p>
          </div>
          <p className="text-gray-700 leading-relaxed text-xl text-justify">
            <span className="font-semibold">At Neuva, we believe that science should lead skincare, especially
            when it comes to children. Our formulations are:</span> <br></br>
            Clinically backed and developed in consultation with paediatric dermatologists. <br></br>
            Free from irritants like artificial fragrances, parabens, and sulphates. <br></br>
            Designed to support the skin barrier, not just mask symptoms. <br></br>
            We’re not here to chase trends. We’re here to build trust—with parents,
            with doctors, and most importantly, with the next generation’s skin.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex items-center mb-6">
            <h3 className="text-3xl font-bold mb-2">
            A Call for Conscious Parenting
          </h3>

          <p className="text-right text-sm text-gray-600 ml-auto w-fit">
            <span className="font-semibold">Rohit Lenka</span> • UI/UX Designer
            <br />
            16 June 2025
          </p>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-xl text-justify">
            Social media has revolutionized how we discover products. But in the
            realm of pediatric skincare, influencer marketing can be more
            harmful than helpful. Many parents are swayed by viral reels and
            celebrity endorsements, often without understanding the ingredients
            or their long-term effects on delicate skin. As the pediatric
            skincare market in India grows, so does the responsibility to make
            informed choices. Let’s move beyond influencer hype and embrace a
            holistic, evidence-based approach to skincare—one that respects the
            science and the skin. Because your child deserves more than just
            what’s popular. They deserve what’s proven.
          </p>
          
        </div>
      </div>
       <section className="bg-white text-black px-6 md:px-20 py-16">
        <Testimonials />
      </section>
    </div>

   
  );
};

export default Blog;
