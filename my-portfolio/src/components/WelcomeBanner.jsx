import React, { useEffect } from 'react';
import '../App.css';

const WelcomeBanner = () => {
  useEffect(() => {
    const floatingElements = document.querySelectorAll('.float-icon');
    const parallaxElements = document.querySelectorAll('.bg-illustration');

    const handleMouseMove = (e) => {
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;

      floatingElements.forEach((element, index) => {
        const speed = (index + 1) * 0.3;
        const x = (mouseX - 0.5) * speed * 10;
        const y = (mouseY - 0.5) * speed * 10;
        element.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    const handleScroll = () => {
      const scrolled = window.pageYOffset;

      parallaxElements.forEach((element, index) => {
        const speed = (index + 1) * 0.1;
        element.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

const startExploring = () => {
  const section = document.getElementById('projects');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Trigger animation class
    section.classList.add('animate-right');

    // Remove it after animation duration
    setTimeout(() => {
      section.classList.remove('animate-right');
    }, 4000); // match with animation duration
  } else {
    console.warn("Section with id 'projects' not found.");
  }
};


  return ( 
    <div className="body-banner">
      <div className="banner-wrapper">
        <div className="banner-container">
          <div className="content">
            <h1 className="main-heading animate-left">
              Welcome to My World of Projects
            </h1>
            <p className="hero-role animate-right">
              From concepts to creations — take a look at my latest work. I build modern, scalable, and beautiful digital experiences.
            </p>

            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-10 opacity-60"></div>

            <button
              className="cta-button group"
              onClick={startExploring}
            >
              Start Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
