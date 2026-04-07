import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const CertificatesBanner = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger only once
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full pt-16 pb-16 md:pt-24 md:pb-24 flex items-center justify-center bg-white mb-5 px-6 sm:px-12 lg:px-20"
    >
      <div className="text-center max-w-3xl">
        <h1
          className={`text-4xl md:text-5xl font-bold text-[#111827] mb-2 gradient-text ${
            isVisible ? 'animate-right' : 'opacity-0'
          }`}
        >
          Certificates & Credentials
        </h1>

        <h2 className={`hero-role text-center ${isVisible ? 'animate-right' : 'opacity-0'}`}>
          Every Certificate Tells a Story of Mastery.
        </h2>

        <div
          className={`w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-6 rounded-full ${
            isVisible ? 'animate-right' : 'opacity-0'
          }`}
        ></div>

        <br />

        <p
          className={`text-base md:text-lg text-gray-700 mb-10 ${
            isVisible ? 'animate-left' : 'opacity-0'
          }`}
        >
          A complete list of all the certifications I’ve earned across development, design, and
          technology — showcasing my dedication to continuous learning and professional growth.
        </p>

        <Link
          to="/certificates"
          className={`gradient-button bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold text-base py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-xl hover:shadow-purple-500/40 text-center ${
            isVisible ? 'fade-up-button' : 'opacity-0'
          }`}
        >
          View My Certificates
        </Link>
      </div>
    </section>
  );
};

export default CertificatesBanner;
