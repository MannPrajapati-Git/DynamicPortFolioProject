import React from "react";
import { Link } from "react-router-dom";
import '../App.css';

const ContactBanner = () => {
  return (
    <section className="w-full py-20 px-6 sm:px-12 lg:px-20 text-center animate-on-scroll">
      <div className="max-w-4xl mx-auto space-y-6 " >
        <h2 className="text-4xl font-bold text-center mb-4 animate-right gradient-text right-to-left animate-on-scroll">
          Let’s Build Something Together
        </h2>

        <p className="hero-role text-center right-to-left animate-right animate-on-scroll">
          Have a project in mind or just want to connect? I’d love to hear from you.
        </p>

        <div className="w-24 h-1 bg-purple-500 mx-auto animate-right rounded-full mb-8"></div>

        <p className="text-gray-600 max-w-2xl mx-auto animate-left left-to-right animate-on-scroll">
          Whether it's collaboration, full-time opportunities, or just geeking out over tech — drop me a message. I respond fast, promise!
        </p>

        <Link
          to="/contact"
          className="gradient-button fade-up animate-on-scroll"
        >
          Get In Touch
        </Link>
      </div>
    </section>
  );
};

export default ContactBanner;
