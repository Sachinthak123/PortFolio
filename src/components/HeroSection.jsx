import React from "react";
import heroImage from '../assets/sachin.png';
import resume from '../assets/resume.pdf';
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="h-[90vh] flex items-center bg-slate-600 text-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="text-2xl mb-3">Hello 👋</h2>

          <h1 className="text-6xl font-bold">Sachin Thak</h1>

          <p className="mt-4 text-xl text-gray-300">
            Frontend Developer specializing in React.js, JavaScript and Tailwind
            CSS.
          </p>

          <div className="flex gap-4 mt-8">
            <Link to='/contact' className="bg-blue-600 px-6 py-3 rounded-lg">
              Hire Me
            </Link>

            <a href={resume} target="_blank" className="border px-6 py-3 rounded-lg">Download CV</a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src={heroImage}
            alt=""
            className="w-80 rounded-full border-4 border-blue-500"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
