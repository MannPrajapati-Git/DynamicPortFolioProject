import React from "react";
import { Link } from "react-router-dom";
import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import "../App.css";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-500 to-purple-900 text-white w-full">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-start">

        {/* Left: Logo & Slogan */}
        <div className="text-left">
          <h2 className="text-2xl font-bold tracking-wide">
            MANN’s <span className="text-black">PORTFOLIO</span>
          </h2>
          <p className="text-xl mt-2 italic">
            Started With <span className="font-bold text-black">C</span>, Aiming For{" "}
            <span className="font-bold text-black">CEO</span>
          </p>
        </div>

        {/* Center: Social Icons */}
        <div className="text-center sm:col-span-2 md:col-span-1">
          <h3 className="text-lg font-semibold mb-3">Let's Connect</h3>
          <div className="flex justify-center gap-5 text-2xl">
            <a href="https://www.linkedin.com/in/prajapatimann2502" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://github.com/MannPrajapati-Git" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/mannprajapati.ai/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Right: Quick Links */}
        <div className="text-left sm:text-right">
          <h3 className="text-lg  font-semibold ">Quick Navigation</h3>
          <ul className="space-y-1">
            {[
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: "Certificates", path: "/certificates" },
              // { name: "Blogs", path: "/blogs" },
              { name: "Contact", path: "/contact" },
            ].map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  className="hover:text-blue-200 text-center transition-all duration-200 inline-block"
                >
                  <span className="underline underline-offset-4">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-lg  border-t border-purple-400 pt-4 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        © 2025 Mann Prajapati. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
