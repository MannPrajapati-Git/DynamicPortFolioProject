import React, { useEffect, useState } from 'react';
import '../App.css';
import '../animations/IntroAnimation.css';
import { useIntroScroll } from '../animations/useIntroScroll';

const Intro = () => {
  useIntroScroll();
  const [resumePath, setResumePath] = useState("/MANN_RESUME.pdf");

  useEffect(() => {
    // Fetch dynamic resume from backend and use download endpoint
    fetch("http://localhost:5000/api/resume")
      .then(res => {
        if (res.ok) {
          return res.json();
        }
        throw new Error("No resume found");
      })
      .then(data => {
        // Use download endpoint instead of direct path for cache busting
        if (data && data.originalName) {
          setResumePath("http://localhost:5000/api/resume/download");
        }
      })
      .catch(err => {
        console.log("Using static resume:", err.message);
        // Keep default static resume path
      });
  }, []);

  return (
   <section className="section-container bg-white mt-12 md:mt-20 pb-0 md:pb-0 px-6 sm:px-12 lg:px-20">

  

        {/* Text Content - Left on desktop, Top on mobile */}
        <div className="hero-section animate-on-scroll animate-right flex flex-col items-center justify-center text-center md:max-w-md lg:max-w-xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Hi, I'm <span className="gradient-text-purple">Mann Prajapati</span>
          </h1>

          <h2 className="hero-role text-xl sm:text-2xl md:text-3xl mt-2">
            MERNSTACK Developer
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full "></div>
          <br />

          <p className="animate-left text-black  sm:text-lg">
            who builds modern, responsive websites using AI tools and technologies like React and Tailwind CSS. With a strong foundation in both frontend and backend development, I love creating sleek interfaces, intelligent systems, and user-friendly digital experiences. Whether it's designing stylish portfolios, smart AI assistants, or dynamic web apps, I combine creativity with clean code to bring ideas to life.
          </p>

          <div className="fade-up-button mt-8">
            <a
              href={resumePath}
              className="resume-button inline-block px-6  bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              download
            >
              Download Resume
            </a>
          </div>
        </div>


        {/* Image Content - Right on desktop, Bottom on mobile */}
        <div className="about-right animate-on-scroll animate-left md:mt-0">
          <div className="w-[280px] h-[430px] sm:w-[280px] sm:h-[430px] md:w-[300px] md:h-[430px] rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 shadow-xl mx-auto">
            <img
              src="/mann.jpeg"
              alt="Mann Prajapati"
              className="w-full h-full object-cover rounded-2xl  border-4 border-white"
            />
          </div>
        </div>

  
    </section>
  );
};

export default Intro;