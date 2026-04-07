import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../App.css"; // Assuming animations defined globally

const ProjectsBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const bannerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (bannerRef.current) {
      observer.observe(bannerRef.current);
    }

    return () => {
      if (bannerRef.current) {
        observer.unobserve(bannerRef.current);
      }
    };
  }, []);

  return (
    <section
      className="bg-white py-16 md:py-24 px-6 sm:px-12 lg:px-20"
      ref={bannerRef}
    >
      <div className="max-w-4xl mx-auto text-center space-y-8">

        {/* Title */}
        <div className={`transition-all duration-1000 ${isVisible ? 'slide-in-left' : 'opacity-0 translate-x-[-50px]'}`}>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight title-gradient gradient-text-purple">
            My Digital Creations
          </h1>
          <br />
          <h5 className="hero-role text-center">
            Building Experiences, Not Just Interfaces
          </h5>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Description */}
        <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'slide-in-right' : 'opacity-0 translate-x-[50px]'}`}>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-medium">
            Take a look at some of my finest projects — thoughtfully designed and expertly developed using modern technologies, clean UI practices, and a touch of creativity. Each project reflects my dedication to solving real-world problems with elegant digital solutions. Click below to explore the full collection and see how I bring ideas to life through code.
          </p>
        </div>

        {/* CTA Button */}
        <div className={`transition-all duration-700 delay-500 ${isVisible ? 'fade-up' : 'opacity-0 translate-y-10'}`}>

          <Link to="/projects">
            <button className="gradient-button px-8 py-4 rounded-full text-white font-bold text-lg shadow-lg">
              Explore Projects
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ProjectsBanner;
