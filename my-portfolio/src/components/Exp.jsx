// import React, { useEffect, useRef, useState } from "react";
// import "../App.css";

// const ExperienceSection = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef(null);

//   const experiences = [
//     {
//       id: 1,
//       title: "Coding Instructor",
//       company: "Krishna Institute of Computer Technology | KICT",
//       duration: "June 1, 2024 – June 30, 2024",
//       responsibilities: [
        // "Taught core programming languages including C, C++, Java , and Python using hands-on learning techniques.",
        // "Guided students in understanding fundamental concepts and developing logical thinking for problem-solving.",
        // "Focused on practical implementation to enhance coding efficiency and real-world application knowledge.",
//       ],
//     },
//     {
//       id: 2,
//       title: "Software Development Intern (React.js & Python)",
//       company: "Fintosa Technologies Pvt Ltd",
//       duration: "July 1, 2025 – August 31, 2025",
//       responsibilities: [
        // "Worked on software development projects using React.js and Python under the Software Development department.",
        // "Gained hands-on experience in full-stack development and exposure to real-world coding practices.",
        // "Collaborated with senior developers, reporting to a Fullstack Developer for guidance and mentorship.",
        // "Learned to adhere to company policies, maintain confidentiality, and perform tasks diligently.",
        // "Developed problem-solving skills and improved technical knowledge through practical project involvement."
//       ],
//     },
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setIsVisible(true);
//       },
//       {
//         threshold: 0.1,
//         rootMargin: "0px 0px -100px 0px",
//       }
//     );
//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => {
//       if (sectionRef.current) observer.unobserve(sectionRef.current);
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="px-4 sm:px-6 lg:px-8 experience-section-wrapper"
//     >
//       <div className="max-w-7xl mx-auto">
//         {/* Section Title */}
//         <div
//           className={`text-center mb-16 transition-all duration-1000 ${isVisible
//               ? "animate-slide-left"
//               : "opacity-0 -translate-x-12"
//             }`}
//         >
//           <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
//             Experience
//           </h2>
//           <p className="hero-role text-center">
//             My professional journey and key achievements
//           </p>
//           <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
//           <br />
//         </div>

//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
//           {/* Timeline - Desktop only */}
//           <div className="hidden lg:flex flex-col items-center flex-shrink-0">
//             <div className="relative">
//               <div
//                 className={`timeline-line h-96 ml-2 ${isVisible ? "animate" : ""
//                   }`}
//               ></div>
//               <div className="absolute top-0 left-0">
//                 <div
//                   className={`timeline-dot ${isVisible ? "animate-in" : ""}`}
//                 ></div>
//               </div>
//               <div className="absolute top-1/2 left-0 transform -translate-y-1/2">
//                 <div
//                   className={`timeline-dot ${isVisible ? "animate-in" : ""}`}
//                 ></div>
//               </div>
//               <div className="absolute bottom-0 left-0">
//                 <div
//                   className={`timeline-dot ${isVisible ? "animate-in" : ""}`}
//                 ></div>
//               </div>
//             </div>
//           </div>

//           {/* Experience Cards */}
//           <div className="flex-1 space-y-8">
//             {experiences.map((exp, index) => (
//               <div
//                 key={exp.id}
//                 className={`experience-card p-8 rounded-2xl transition-all duration-1000 delay-${index * 100} ${isVisible
//                     ? "animate-slide-right"
//                     : "opacity-0 translate-x-12"
//                   }`}
//               >
//                 <h3 className="text-2xl font-bold text-gray-800 mb-2">
//                   {exp.title}
//                 </h3>
//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
//                   <p className="text-lg font-semibold gradient-text">
//                     {exp.company}
//                   </p>
//                   <p className="text-gray-600 font-medium">{exp.duration}</p>
//                 </div>
//                 <div className="space-y-3">
//                   {exp.responsibilities.map((res, i) => (
//                     <div
//                       key={i}
//                       className="bullet-point text-gray-700 leading-relaxed"
//                     >
//                       {res}
//                     </div>
//                   ))}
//                 </div>
//                 <div className="mt-6 flex justify-end">
//                   <div className="w-12 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Mobile Timeline Dots */}
//         <div className="lg:hidden flex justify-center mt-12 space-x-4">
//           {experiences.map((_, index) => (
//             <div
//               key={index}
//               className={`timeline-dot ${isVisible ? "animate-in" : ""}`}
//             ></div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;



import React, { useEffect, useRef, useState } from "react";
import "../App.css";

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const [experiences, setExperiences] = useState([]);

  // fetch experiences from backend
  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/experiences");
        const data = await res.json();
        setExperiences(data);
      } catch (err) {
        console.error("Error fetching experiences", err);
      }
    };

    fetchExperiences();
  }, []);

  // intersection observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-6 sm:px-12 lg:px-20 experience-section-wrapper"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "animate-slide-left" : "opacity-0 -translate-x-12"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            Experience
          </h2>
          <p className="hero-role text-center">
            My professional journey and key achievements
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
          <br />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {/* Timeline - Desktop only */}
          <div className="hidden lg:flex flex-col items-center flex-shrink-0">
            <div className="relative">
              <div
                className={`timeline-line h-96 ml-2 ${
                  isVisible ? "animate" : ""
                }`}
              ></div>
              <div className="absolute top-0 left-0">
                <div
                  className={`timeline-dot ${
                    isVisible ? "animate-in" : ""
                  }`}
                ></div>
              </div>
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2">
                <div
                  className={`timeline-dot ${
                    isVisible ? "animate-in" : ""
                  }`}
                ></div>
              </div>
              <div className="absolute bottom-0 left-0">
                <div
                  className={`timeline-dot ${
                    isVisible ? "animate-in" : ""
                  }`}
                ></div>
              </div>
            </div>
          </div>

          {/* Experience Cards */}
          <div className="flex-1 space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={exp._id || index}
                className={`experience-card p-6 sm:p-8 rounded-2xl transition-all duration-10 delay-${index *
                  100} ${
                  isVisible
                    ? "animate-slide-right"
                    : "opacity-0 translate-x-12"
                }`}
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {exp.title}
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <p className="text-lg font-semibold gradient-text">
                    {exp.company}
                  </p>
                  <p className="text-gray-600 font-medium">
                    {exp.duration}
                  </p>
                </div>
                <div className="space-y-3">
                  {exp.responsibilities?.map((res, i) => (
                    <div
                      key={i}
                      className="bullet-point text-gray-700 leading-relaxed"
                    >
                      {res}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-end">
                  <div className="w-12 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline Dots */}
        <div className="lg:hidden flex justify-center mt-12 space-x-4">
          {experiences.map((_, index) => (
            <div
              key={index}
              className={`timeline-dot ${isVisible ? "animate-in" : ""}`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
