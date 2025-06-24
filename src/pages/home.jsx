import React from 'react';

const Home = () => {
  return (
    <div className="h-screen bg-blue-300">
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="text-xl ml-10 font-semibold text-green-600">MyApp</div>
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-green-600 cursor-pointer">Home</li>
          <li className="hover:text-green-600 cursor-pointer">About</li>
          <li className="hover:text-green-600 cursor-pointer">Contact</li>
        </ul>
      </nav>

      <div className="mt-[10px] flex justify-center items-center h-full">
        <h1 className="text-white  text-4xl font-bold">Welcome to Neuva Life Sciences</h1>
      </div>
    </div>
  );
};

export default Home;
