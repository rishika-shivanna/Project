import React from "react";

const blogPosts = [
  {
    title: "Why Neuva Lifesciences?",
    image: "/images/Baby2.jpg", 
    content: `We believe in Science-First Pediatric Skin care. In a country as diverse and dynamic as India, one thing remains constant—parents want the best for their children. Yet, when it comes to skincare for babies and young children, the market is surprisingly underdeveloped and often misled by trends rather than science. Despite the growing awareness around skincare, most products are still designed for adult skin—leaving children’s unique dermatological needs largely unmet.`
  },
  {
    title: "Why Pediatric Skin Needs Special Care",
    image: "/images/Baby6.jpg",
    content: `Children’s skin is not just a smaller version of adult skin. It’s thinner, more permeable, and more prone to irritation and infection. According to pediatric dermatologists, the skin barrier in infants is still developing, making it more susceptible to allergens, pollutants, and harsh chemicals.`
  },
  {
    title: "The Neuva Approach: Science Over Sensationalism",
    image: "/images/Baby7.png",
    content: `At Neuva, we believe that science should lead skincare, especially when it comes to children. Our formulations are: 
    • Clinically backed and developed in consultation with paediatric dermatologists. 
    • Free from irritants like artificial fragrances, parabens, and sulphates. 
    • Designed to support the skin barrier, not just mask symptoms.
    We’re not here to chase trends. We’re here to build trust—with parents, with doctors, and most importantly, with the next generation’s skin.`
  },
  {
    title: "A Call for Conscious Parenting",
    image: "/images/Baby8.jpg",
    content: `Social media has revolutionized how we discover products. But in the realm of pediatric skincare, influencer marketing can be more harmful than helpful. Many parents are swayed by viral reels and celebrity endorsements, often without understanding the ingredients or their long-term effects on delicate skin. Let’s move beyond influencer hype and embrace a holistic, evidence-based approach to skincare—one that respects the science and the skin. Because your child deserves more than just what’s popular. They deserve what’s proven.`
  }
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-white text-black px-6 md:px-20 py-16 relative">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-2xl md:text-4xl font-bold leading-tight">
          YOUR BABY’S SKIN IS SPEAKING—{" "}
          <span className="text-orange-500">ARE YOU LISTENING?</span>
        </h1>
        <p className="mt-4 text-gray-700 text-lg md:text-xl">
          DISCOVER WHAT DELICATE SKIN REALLY NEEDS, BACKED BY SCIENCE
        </p>
      </div>

      {/* Blog Section */}
      <div>
        <h2 className="text-xl font-semibold mb-8">Recent Blog Posts</h2>

        {blogPosts.map((post, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 items-center"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-60 object-cover rounded-lg shadow-md"
            />
            <div className="md:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl md:text-3xl font-bold">{post.title}</h3>
                
              </div>
              <p className="text-gray-700 leading-relaxed text-lg text-justify whitespace-pre-line">
                {post.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
