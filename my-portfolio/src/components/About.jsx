import React from "react";
import { Link } from "react-router-dom";
import "../animations/IntroAnimation.css";
import useScrollAnimation from "../animations/useScrollAnimation";

const AboutMe = () => {
  useScrollAnimation(); // Custom scroll animation hook

  return (
    <section className="about-section bg-white px-6 sm:px-12 lg:px-20">
      <div className="about-container !max-w-none !px-0">
        {/* Image Left */}
        <div className="about-left animate-left from-right">
          <div className="about-image-wrapper">
            <img
              src="/WhoAmI2.png"
              alt="Mann Prajapati"
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>

        {/* Text Right */}
        <div className="about-right mr-20">
          <h2 className="text-4xl font-bold text-center animate-right mb-4 gradient-text">Who Am I?</h2>

          <p className="hero-role text-center animate-right">
            A MERNSTACK Developer & Coding Mentor
          </p>
          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full animate-right mb-8"></div>
          <p className="text-base text-black-600 mb-8 animate-left  text-center">
            I'm currently pursuing my B.Tech in Information Technology from Indus University, Ahmedabad.
            <br /><br />
            Alongside my academics, I've worked as a coding instructor, teaching over 30+ students in C, C++, Java, Python, and MERNSTACK — helping them learn through real-world logic and practical methods.
            <br /><br />
            This combination of learning and teaching has shaped my mindset to approach coding with clarity, patience, and continuous improvement.
          </p>

          {/* Scroll Animation only on buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-on-scroll fade-up">
            <Link
              to="/projects"
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-full transition-transform duration-300 hover:scale-105 text-center"
            >
              View My Projects
            </Link>
            <Link
              to="/contact"
              className="bg-white border border-indigo-500 text-indigo-500 font-semibold py-3 px-6 rounded-full transition-transform duration-300 hover:scale-105 text-center"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
