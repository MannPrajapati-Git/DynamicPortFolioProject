import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const BlogSection = () => {
  return (
    <section className="blog-section animate-on-scroll px-6 sm:px-12 lg:px-20">
      {/* Mobile-only Top Images */}
      <div className="mobile-top-images px-4">
        <img src="https://picsum.photos/seed/blog1/140" alt="blog1" />
        <img src="https://picsum.photos/seed/blog3/130" alt="blog3" />
        <img src="https://picsum.photos/seed/blog5/120" alt="blog5" />
      </div>

      {/* Text Content */}
      <div className="blog-content    ">
        <h1 className="text-4xl font-bold text-center mb-4 gradient-text animate-right fade-left">Journey in Frames</h1>
        <h2 className="hero-role text-center fade-left animate-right">Growth in Pixels — Moments That Shaped Me</h2>
        <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full mb-8 animate-right"></div>
        
        <p className="text-gray-600 mb-8 text-lg md:text-xl animate-left text-center fade-right">
          My journey in frames — a visual record of where I’ve been, what I’ve built, and the people and challenges that shaped me along the way.
        </p>
        <Link to="/blogs" className="gradient-button  fade-up animate-on-scroll">
          Visit My Blog
        </Link>
      </div>

      {/* Mobile-only Bottom Images */}
      <div className="mobile-bottom-images">
        <img src="https://picsum.photos/seed/blog2/160" alt="blog2" />
        <img src="https://picsum.photos/seed/blog4/150" alt="blog4" />
        <img src="https://picsum.photos/seed/blog6/135" alt="blog6" />
      </div>

      {/* Desktop Floating Images */}
      <div className="floating-images">
        <img src="https://picsum.photos/seed/blog1/140" alt="blog1" className="float-img img1 animate-pulse" />
        <img src="https://picsum.photos/seed/blog2/160" alt="blog2" className="float-img img2 animate-pulse" />
        <img src="https://picsum.photos/seed/blog3/130" alt="blog3" className="float-img img3 animate-pulse" />
        <img src="https://picsum.photos/seed/blog4/150" alt="blog4" className="float-img img4 animate-pulse" />
        <img src="https://picsum.photos/seed/blog5/120" alt="blog5" className="float-img img5 animate-pulse" />
        <img src="https://picsum.photos/seed/blog6/135" alt="blog6" className="float-img img6 animate-pulse" />
        <img src="https://picsum.photos/seed/blog7/125" alt="blog7" className="float-img img7 animate-pulse" />
        <img src="https://picsum.photos/seed/blog8/145" alt="blog8" className="float-img img8 animate-pulse" />
        <img src="https://picsum.photos/seed/blog9/150" alt="blog9" className="float-img img9 animate-pulse" />
        <img src="https://picsum.photos/seed/blog10/110" alt="blog10" className="float-img img10 animate-pulse" />
      </div>
    </section>
  );
};

export default BlogSection;
