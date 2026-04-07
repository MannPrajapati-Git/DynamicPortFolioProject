// import React, { useEffect } from 'react';
// import './CertificateShelfs.css';

// const CertificateShelfs = () => {
//   useEffect(() => {
//     // Add subtle parallax effect to shelves on scroll
//     const handleScroll = () => {
//       const scrolled = window.pageYOffset;
//       const shelves = document.querySelectorAll('.shelf');
      
//       shelves.forEach((shelf, index) => {
//         const rate = scrolled * -0.5;
//         shelf.style.transform = `translateY(${rate * (index + 1) * 0.1}px)`;
//       });
//     };

//     // Add entrance animation trigger on scroll
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: '0px 0px -50px 0px'
//     };

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           entry.target.style.animationPlayState = 'running';
//         }
//       });
//     }, observerOptions);

//     document.querySelectorAll('.shelf-container').forEach(shelf => {
//       observer.observe(shelf);
//     });

//     window.addEventListener('scroll', handleScroll);
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       observer.disconnect();
//     };
//   }, []);

//   const viewCertificate = (certId) => {
//     // Simulate certificate viewing
//     const certificates = {
//       'aws-solutions': 'AWS Solutions Architect Certificate',
//       'azure-fundamentals': 'Azure Fundamentals Certificate',
//       'react-advanced': 'Advanced React Development Certificate',
//       'javascript-algorithms': 'JavaScript Algorithms Certificate',
//       'node-express': 'Node.js & Express Mastery Certificate',
//       'mongodb-developer': 'MongoDB Developer Certificate',
//       'docker-kubernetes': 'Docker & Kubernetes Certificate'
//     };
    
//     alert(`Opening ${certificates[certId]}...\n\nIn a real application, this would open the certificate in a modal or new tab.`);
//   };

//   return (
//     <div className="certificate-shelfs">
//       <div className="floating-particles">
//         {[...Array(9)].map((_, i) => (
//           <div key={i} className="particle"></div>
//         ))}
//       </div>

//       <div className="container">
//         <div className="header mt-12">
//           <h1>Professional Certifications</h1>
//           <p>A showcase of technical achievements and continuous learning</p>
//         </div>

//         <div className="shelf-container">
//           <div className="shelf">
//             <h3 className="shelf-title">Cloud & Infrastructure</h3>
//             <div className="certificates-row">
//               <div className="certificate-card" onClick={() => viewCertificate('aws-solutions')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">AWS Solutions Architect</h4>
//                     <p className="certificate-issuer">Amazon Web Services</p>
//                   </div>
//                   <div className="certificate-icon">AWS</div>
//                   <div className="certificate-date">Issued: March 2024</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//               <div className="certificate-card" onClick={() => viewCertificate('azure-fundamentals')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">Azure Fundamentals</h4>
//                     <p className="certificate-issuer">Microsoft</p>
//                   </div>
//                   <div className="certificate-icon">AZ</div>
//                   <div className="certificate-date">Issued: January 2024</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="shelf-container">
//           <div className="shelf">
//             <h3 className="shelf-title">Frontend Development</h3>
//             <div className="certificates-row">
//               <div className="certificate-card" onClick={() => viewCertificate('react-advanced')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">Advanced React Development</h4>
//                     <p className="certificate-issuer">Meta</p>
//                   </div>
//                   <div className="certificate-icon">⚛️</div>
//                   <div className="certificate-date">Issued: February 2024</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//               <div className="certificate-card" onClick={() => viewCertificate('javascript-algorithms')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">JavaScript Algorithms</h4>
//                     <p className="certificate-issuer">freeCodeCamp</p>
//                   </div>
//                   <div className="certificate-icon">JS</div>
//                   <div className="certificate-date">Issued: December 2023</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="shelf-container">
//           <div className="shelf">
//             <h3 className="shelf-title">Backend & Database</h3>
//             <div className="certificates-row">
//               <div className="certificate-card" onClick={() => viewCertificate('node-express')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">Node.js & Express Mastery</h4>
//                     <p className="certificate-issuer">Udemy</p>
//                   </div>
//                   <div className="certificate-icon">📦</div>
//                   <div className="certificate-date">Issued: November 2023</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//               <div className="certificate-card" onClick={() => viewCertificate('mongodb-developer')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">MongoDB Developer</h4>
//                     <p className="certificate-issuer">MongoDB University</p>
//                   </div>
//                   <div className="certificate-icon">🍃</div>
//                   <div className="certificate-date">Issued: October 2023</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="shelf-container">
//           <div className="shelf">
//             <h3 className="shelf-title">DevOps & Security</h3>
//             <div className="certificates-row">
//               <div className="certificate-card" onClick={() => viewCertificate('docker-kubernetes')}>
//                 <div className="certificate-content">
//                   <div className="certificate-header">
//                     <h4 className="certificate-title">Docker & Kubernetes</h4>
//                     <p className="certificate-issuer">Linux Foundation</p>
//                   </div>
//                   <div className="certificate-icon">🐳</div>
//                   <div className="certificate-date">Issued: September 2023</div>
//                 </div>
//                 <button className="view-btn">View Certificate</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CertificateShelfs;


// import React, { useState } from "react";
// import "./CertificateShelfs.css";

// const certificates = [
//   {
//   id: "1",
//   title: "Coding Instructor Internship",
//   issuer: "Krishna Institute of Computer Technology (KICT)",
//   image: "/1.jpg",
//   date: "June 2024",
// },
//   {
//   id: "2",
//   title: "Software Development Internship (React.js & Python)",
//   issuer: "Fintosa Technologies Pvt Ltd",
//   image: "/2.jpg",
//   date: "August 2025",
// },
//   {
//   id: "3",
//   title: "Build Website With AI",
//   issuer: "Simplilearn",
//   image: "/3.jpg",
//   date: "May 2025",
// },
//   {
//   id: "4",
//   title: "CyberSecurity Basics",
//   issuer: "Skill India Digital Hub",
//   image: "/4.JPG",
//   date: "Jun 2024",
// },
//   {
//   id: "5",
//   title: "Core Python",
//   issuer: "GeeksForGeeks (GFG)",
//   image: "/5.png",
//   date: "2025",
// },
//   {
//   id: "6",
//   title: "INDUS Hackathon 2025",
//   issuer: "INDUS UNIVERSITY",
//   image: "/6.jpg",
//   date: "January 2025",
// },
//   {
//   id: "7",
//   title: "AI For Beginners",
//   issuer: "HP Foundation",
//   image: "/7.png",
//   date: "March 2025",
// },
//   {
//   id: "8",
//   title: "Instagram Marketing Basics Course",
//   issuer: "Simplilearn",
//   image: "/8.jpg",
//   date: "February 2025",
// },
//   {
//   id: "9",
//   title: "Web Development",
//   issuer: "InternShala Trainings",
//   image: "/9.png",
//   date: "January 2024",
// },
//   {
//   id: "10",
//   title: "Introduction to MERNSTACK",
//   issuer: "Simplilearn",
//   image: "/10.jpg",
//   date: "February 2025",
// },
//   {
//   id: "11",
//   title: "CHATGPT Bootcamp 3 Days",
//   issuer: "LetsUpgrade",
//   image: "/11.jpg",
//   date: "February 2025",
// },
//   {
//   id: "12",
//   title: "CANVA Bootcamp 2 Days",
//   issuer: "LetsUpgrade",
//   image: "/12.jpg",
//   date: "February 2025",
// },
//   {
//   id: "13",
//   title: "HTML & CSS Bootcamp 3 Days",
//   issuer: "LetsUpgrade",
//   image: "/13.jpg",
//   date: "March 2025",
// },
//   {
//   id: "14",
//   title: "Prompt Engineering Bootcamp 3 Days",
//   issuer: "LetsUpgrade",
//   image: "/14.jpg",
//   date: "April 2025",
// },
//   {
//   id: "15",
//   title: "AI WorkShop 4 Days",
//   issuer: "Newton School",
//   image: "/15.jpg",
//   date: "March 2025",
// },
//   {
//   id: "16",
//   title: "Python For DataScience : Basics to Projects",
//   issuer: "SkillEcted",
//   image: "/16.png",
//   date: "August 2025",
// },
//   {
//   id: "17",
//   title: "Python For Mathematical Problem Solving",
//   issuer: "INDUS UNIVERSITY",
//   image: "/17.png",
//   date: "February 2025",
// },
//   {
//   id: "18",
//   title: "Building A FullStack Application From Scratch",
//   issuer: "Tops Technologies",
//   image: "/18.JPG",
//   date: "March 2025",
// },
//   {
//   id: "19",
//   title: "Web Development",
//   issuer: "InternShala | SkillIndia",
//   image: "/19.JPG",
//   date: "January 2024",
// },
//   {
//   id: "19",
//   title: "Website UI/UX Designing Using ChatGpt",
//   issuer: "Simplilearn",
//   image: "/20.jpg",
//   date: "February 2025",
// },

// ];

// const CertificateShelfs = () => {
//   const [selectedCert, setSelectedCert] = useState(null);

//   const openModal = (cert) => {
//     setSelectedCert(cert);
//   };

//   const closeModal = () => {
//     setSelectedCert(null);
//   };

//   return (
//     <div className="certificate-shelfs">

//       <div className="container">
//         <div className="header mt-12">
//           <h1 className="gradient-text animate-left">Professional Certifications</h1>
//           <p className="hero-role animate-right">A showcase of technical achievements and continuous learning</p>
//                <div className="w-16 h-1 bg-gradient-to-r animate-left from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
//         </div>

//         {/* One shelf with two certificates */}
//         <div className="shelf-container animate-left">
//           <div className="shelf">
//             <div className="certificates-row">
//               {certificates.map((cert) => (
//                 <div className="certificate-card" key={cert.id}>
//                   <img
//                     src={cert.image}
//                     alt={cert.title}
//                     className="certificate-thumbnail"
//                   />
//                   <div className="certificate-content">
//                     <h4>{cert.title}</h4>
//                     <p>{cert.issuer}</p>
//                     <div className="certificate-date">Issued: {cert.date}</div>
//                     <button
//                       className="view-btn"
//                       onClick={() => openModal(cert)}

//                     >
//                       View Certificate
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* 👉 COPY FROM HERE TO ADD ANOTHER SHELF */}
//         {/* Just duplicate the entire shelf-container block above */}

//         {/* Modal preview */}
//         {selectedCert && (
//           <div className="certificate-modal">
//             <div className="modal-content">
//               <button className="close-btn" onClick={closeModal}>
//                 ✖
//               </button>
//               <h2>{selectedCert.title}</h2>
//               <p>Issued by: {selectedCert.issuer}</p>
//               <img
//                 src={selectedCert.image}
//                 alt={selectedCert.title}
//                 className="certificate-full"
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CertificateShelfs;







import React, { useState, useEffect } from "react";
import "./CertificateShelfs.css";
import { CloseIcon } from "./IconComponents";

const CertificateShelfs = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/certificates");
        const data = await res.json();
        // backend already sorts newest first; if not, we could reverse here
        setCertificates(data);
      } catch (err) {
        console.error("Error fetching certificates", err);
      }
    };
    fetchCerts();
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedCert]);

  const openModal = (cert) => {
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
  };

  return (
    <div className="certificate-shelfs px-6 sm:px-12 lg:px-20">
      <div className="container">
        <div className="header mt-12">
          <h1 className="gradient-text animate-left">
            Professional Certifications
          </h1>
          <p className="hero-role animate-right">
            A showcase of technical achievements and continuous learning
          </p>
          <div className="w-16 h-1 bg-gradient-to-r animate-left from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <div className="shelf-container animate-left">
          <div className="shelf">
            <div className="certificates-row">
              {certificates.map((cert) => (
                <div className="certificate-card" key={cert._id}>
                  <img
                    src={`http://localhost:5000${cert.image}`}
                    alt={cert.title}
                    className="certificate-thumbnail"
                  />
                  <div className="certificate-content">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer}</p>
                    <div className="certificate-date">
                      Issued: {cert.date}
                    </div>
                    <button
                      className="view-btn"
                      onClick={() => openModal(cert)}
                    >
                      View Certificate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {selectedCert && (
          <div className="certificate-modal" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={closeModal}>
                <CloseIcon />
              </button>
              <h2>{selectedCert.title}</h2>
              <p>Issued by: {selectedCert.issuer}</p>
              <img
                src={`http://localhost:5000${selectedCert.image}`}
                alt={selectedCert.title}
                className="certificate-full"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificateShelfs;
