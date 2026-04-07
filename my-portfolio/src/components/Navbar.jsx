import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "/home" },
    // { name: "AboutMe", to: "aboutme" },
    // { name: "Skills", to: "skills" },
    { name: "Projects", to: "/projects" },
    // { name: "Experience", to: "/experience" },
    { name: "Certificates", to: "/certificates" },
    // { name: "Blogs", to: "/blogs" },
  ];

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 sm:px-12 lg:px-20 py-4 bg-white shadow-sm">


        {/* Brand */}
        <Link
          to="/home"
          className="flex items-center gap-1 font-bold text-2xl md:text-3xl"
        >
          <span className="text-[#111827]">MANN’s</span>
          <span className="gradient-text-purple">PORTFOLIO</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link key={item.name} to={item.to} className="underline-animation">
              {item.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-5 py-2 rounded-full text-white bg-gradient-to-r from-[#6366F1] to-[#A855F7] hover:scale-105 hover:shadow-lg transition-all duration-300 font-bold"
          >
            Contact
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </header>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <nav className="flex flex-col p-6 pt-16 space-y-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="underline-animation"
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="px-5 py-2 rounded-full text-white bg-gradient-to-r from-[#6366F1] to-[#A855F7] hover:scale-105 hover:shadow-lg transition-all duration-300 text-center font-bold"
          >
            Contact
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
