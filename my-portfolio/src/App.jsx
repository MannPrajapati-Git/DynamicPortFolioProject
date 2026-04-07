// import { Routes, Route } from "react-router-dom";
// import { useEffect } from "react";
// import "./App.css";

// import Home from "./pages/Home";
// import AboutMe from "./pages/AboutMe";
// import Skills from "./pages/Skills";
// import Projects from "./pages/Projects";
// import Experience from "./pages/Experience";
// import Certificates from "./pages/Certificates";
// // import Blogs from "./pages/Blogs";
// import Contact from "./pages/Contact";
// import ScrollToTop from "./helper/ScrollToTop";


// import Cursor from "./animations/Cursor";


// import AdminLayout from "./pages/admin/AdminLayout";
// import AdminHome from "./pages/admin/AdminHome";
// import AdminProjects from "./pages/admin/AdminProjects";
// import AdminCertificates from "./pages/admin/AdminCertificates";



// const App = () => {
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("animate-in");
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const animatedSections = document.querySelectorAll(".animate-on-scroll");
//     animatedSections.forEach((section) => observer.observe(section));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <>
//       <Cursor />
//       <ScrollToTop />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/aboutme" element={<AboutMe />} />
//         <Route path="/skills" element={<Skills />} />
//         <Route path="/projects" element={<Projects />} />
//         <Route path="/experience" element={<Experience />} />
//         <Route path="/certificates" element={<Certificates />} />
//         {/* <Route path="/blogs" element={<Blogs />} /> */}
//         <Route path="/contact" element={<Contact />} />

//         <Route path="/admin" element={<AdminLayout />}>
//           <Route path="home" element={<AdminHome />} />
//           <Route path="projects" element={<AdminProjects />} />
//           <Route path="certificates" element={<AdminCertificates />} />
//         </Route>




//       </Routes>
//     </>
//   );
// };

// export default App;





// import { Routes, Route } from "react-router-dom";
// import { useEffect } from "react";
// import "./App.css";

// import Home from "./pages/Home";
// import AboutMe from "./pages/AboutMe";
// import Skills from "./pages/Skills";
// import Projects from "./pages/Projects";
// import Experience from "./pages/Experience";
// import Certificates from "./pages/Certificates";
// // import Blogs from "./pages/Blogs";
// import Contact from "./pages/Contact";
// import ScrollToTop from "./helper/ScrollToTop";

// import Cursor from "./animations/Cursor";

// import AdminLayout from "./pages/admin/AdminLayout";
// import AdminHome from "./pages/admin/AdminHome";
// import AdminProjects from "./pages/admin/AdminProjects";
// import AdminCertificates from "./pages/admin/AdminCertificates";

// import AdminLogin from "./pages/admin/AdminLogin";
// import ProtectedRoute from "./components/ProtectedRoute";

// const App = () => {
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("animate-in");
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const animatedSections = document.querySelectorAll(".animate-on-scroll");
//     animatedSections.forEach((section) => observer.observe(section));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <>
//       <Cursor />
//       <ScrollToTop />
//       <Routes>
//         {/* public portfolio pages */}
//         <Route path="/" element={<Home />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/aboutme" element={<AboutMe />} />
//         <Route path="/skills" element={<Skills />} />
//         <Route path="/projects" element={<Projects />} />
//         <Route path="/experience" element={<Experience />} />
//         <Route path="/certificates" element={<Certificates />} />
//         {/* <Route path="/blogs" element={<Blogs />} /> */}
//         <Route path="/contact" element={<Contact />} />

//         {/* ===== Admin auth & dashboard ===== */}
//         {/* hidden login page – sirf tujhe URL pata hoga */}
//         <Route path="/admin/login" element={<AdminLogin />} />

//         {/* protected admin area */}
//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute>
//               <AdminLayout />
//             </ProtectedRoute>
//           }
//         >
//           <Route path="home" element={<AdminHome />} />
//           <Route path="projects" element={<AdminProjects />} />
//           <Route path="certificates" element={<AdminCertificates />} />
//         </Route>
//       </Routes>
//     </>
//   );
// };

// export default App;




import { Routes, Route, Navigate } from "react-router-dom"; // Added Navigate
import { useEffect } from "react";
import "./App.css";

import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";
import ScrollToTop from "./helper/ScrollToTop";

import Cursor from "./animations/Cursor";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminHome from "./pages/admin/AdminHome";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminCertificates from "./pages/admin/AdminCertificates";
import Dashboard from "./pages/admin/Dashboard"; // Import the new Dashboard

import AdminLogin from "./pages/admin/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedSections = document.querySelectorAll(".animate-on-scroll");
    animatedSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Cursor />
      <ScrollToTop />
      <Routes>
        {/* public portfolio pages */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/aboutme" element={<AboutMe />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/contact" element={<Contact />} />

        {/* ===== Admin auth & dashboard ===== */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* protected admin area */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* Redirect /admin to /admin/dashboard */}
          <Route index element={<Navigate to="dashboard" replace />} />
          
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="home" element={<AdminHome />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="certificates" element={<AdminCertificates />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;