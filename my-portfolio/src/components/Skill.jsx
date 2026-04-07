// import React from 'react';
// import '../App.css';
// import useScrollAnimation from "../animations/useScrollAnimation";

// const Skill = () => {
//   useScrollAnimation();

//   const skills = [
//     { name: 'Python', percent: '70%', degree: '252deg' },
//     { name: 'C', percent: '90%', degree: '324deg' },
//     { name: 'C++', percent: '90%', degree: '324deg' },
//     { name: 'Java', percent: '60%', degree: '216deg' },
//     { name: 'HTML', percent: '95%', degree: '342deg' },
//     { name: 'CSS', percent: '90%', degree: '324deg' },
//     { name: 'JavaScript', percent: '75%', degree: '234deg' },
//     { name: 'ReactJS', percent: '90%', degree: '324deg' },
//     { name: 'AI Frontend Tools', percent: '99%', degree: '356deg' },
//     { name: 'Canva', percent: '90%', degree: '324deg' },
//   ];

//   const softSkills = [
//     {
//       title: 'Teaching',
//       desc: 'Explained complex programming concepts to students in a simple, practical way.',
//     },
//     {
//       title: 'Team Collaboration Experience',
//       desc: 'Worked well in group projects and shared responsibilities efficiently.',
//     },
//     {
//       title: 'Team Lead',
//       desc: 'Led small teams during academic projects and guided peers effectively.',
//     },
//     {
//       title: 'Learner-Oriented Mentality',
//       desc: 'Always eager to learn new technologies and improve coding practices.',
//     },
//     {
//       title: 'Good Communication Skills',
//       desc: 'Effective in conveying ideas clearly and confidently in team settings.',
//     },
//     {
//       title: 'Self-Motivated & Passionate',
//       desc: 'Driven by personal goals and passionate about technology and continuous learning.',
//     },
//   ];

//   const tools = {
//     'Development Tools': ['VS Code', 'Git & GitHub'],
//     'Design & AI Tools': ['ChatGpt', 'Canva','Deepseek','ClaudeAi','BlackBox'],
//     'Deployment & Hosting': ['Firebase', 'Netlify', 'Vercel'],
//   };

//   return (
//     <section id="skills" className="px-4 section-bg relative z-10">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center animate-on-scroll fade-up mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
//             Skills & Expertise
//           </h2>
//           <p className="hero-role text-center">
//             AI-Powered Design • Interactive Frontends • Versatile Tool Expertise
//           </p>
//           <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mt-4"></div>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* Technical Skills */}
//           <div className="glassmorphism-card animate-on-scroll from-left rounded-3xl p-8">
//             <div className="text-center mb-8">
//               <div className="text-4xl mb-4">💻</div>
//               <h3 className="text-2xl font-bold gradient-text mb-2">Technical Skills</h3>
//               <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
//             </div>
//             <div className="space-y-4">
//               {skills.map((skill, idx) => (
//                 <div key={idx} className="flex items-center justify-between">
//                   <span className="font-semibold text-gray-700">{skill.name}</span>
//                   <div
//                     className="circular-progress"
//                     style={{ '--progress': skill.degree }}
//                   >
//                     <div className="circular-inner">{skill.percent}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Soft Skills */}
//           <div className="glassmorphism-card animate-on-scroll fade-up rounded-3xl p-8">
//             <div className="text-center mb-8">
//               <div className="text-4xl mb-4">🧠</div>
//               <h3 className="text-2xl font-bold gradient-text mb-2">Soft Skills</h3>
//               <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
//             </div>
//             <div className="space-y-4">
//               {softSkills.map((item, idx) => (
//                 <div key={idx} className="skill-item p-4 rounded-xl">
//                   <div className="flex items-center">
//                     <div className="gradient-dot mr-4"></div>
//                     <span className="font-semibold text-gray-700">{item.title}</span>
//                   </div>
//                   <p className="text-sm text-gray-600 mt-2 ml-6">{item.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Tools & Technologies */}
//           <div className="glassmorphism-card animate-on-scroll from-right rounded-3xl p-8">
//             <div className="text-center mb-8">
//               <div className="text-4xl mb-4">🛠️</div>
//               <h3 className="text-2xl font-bold gradient-text mb-2">Tools & Technologies</h3>
//               <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
//             </div>
//             <div className="space-y-6">
//               {Object.entries(tools).map(([category, list], idx) => (
//                 <div key={idx}>
//                   <h4 className="font-bold text-gray-700 mb-4 text-sm uppercase tracking-wide">{category}</h4>
//                   <div className="flex flex-wrap gap-3">
//                     {list.map((tool, i) => (
//                       <span key={i} className="tool-badge px-4 py-2 rounded-full text-sm font-semibold">
//                         {tool}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skill;





// with admin panel 



import React, { useEffect, useState } from "react";
import "../App.css";
import useScrollAnimation from "../animations/useScrollAnimation";
import { CodeIcon, BrainIcon, ToolsIcon } from "./IconComponents";

const Skill = () => {
  useScrollAnimation();

  // from MongoDB
  const [skills, setSkills] = useState([]);
  const [toolsByCategory, setToolsByCategory] = useState({});

  const softSkills = [
    {
      title: "Teaching",
      desc: "Explained complex programming concepts to students in a simple, practical way.",
    },
    {
      title: "Team Collaboration Experience",
      desc: "Worked well in group projects and shared responsibilities efficiently.",
    },
    {
      title: "Team Lead",
      desc: "Led small teams during academic projects and guided peers effectively.",
    },
    {
      title: "Learner-Oriented Mentality",
      desc: "Always eager to learn new technologies and improve coding practices.",
    },
    {
      title: "Good Communication Skills",
      desc: "Effective in conveying ideas clearly and confidently in team settings.",
    },
    {
      title: "Self-Motivated & Passionate",
      desc: "Driven by personal goals and passionate about technology and continuous learning.",
    },
  ];

  // fetch technical skills + tools from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [skillsRes, toolsRes] = await Promise.all([
          fetch("http://localhost:5000/api/skills"),
          fetch("http://localhost:5000/api/tools"),
        ]);

        const skillsData = await skillsRes.json();
        const toolsData = await toolsRes.json();

        setSkills(skillsData);

        // group tools by category
        const grouped = {};
        toolsData.forEach((t) => {
          if (!grouped[t.category]) grouped[t.category] = [];
          grouped[t.category].push(t.name);
        });
        setToolsByCategory(grouped);
      } catch (err) {
        console.error("Error fetching skills/tools", err);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="skills" className="section-bg relative z-10 px-6 sm:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center animate-on-scroll fade-up mb-12">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Skills & Expertise
          </h2>
          <p className="hero-role text-center">
            AI-Powered Design • Interactive Frontends • Versatile Tool Expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="glassmorphism-card border border-gray-200 animate-on-scroll from-left rounded-3xl p-8">
            <div className="text-center mb-8">
              <CodeIcon className="w-10 h-10 mb-4 mx-auto text-indigo-600" />
              <h3 className="text-2xl font-bold gradient-text mb-2">
                Technical Skills
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
            </div>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill._id} className="skill-item-horizontal">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.percent}</span>
                  </div>
                  <div className="progress-bar-container">
                    <div
                      className="progress-bar-fill"
                      style={{ width: skill.percent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glassmorphism-card border border-gray-200 animate-on-scroll fade-up rounded-3xl p-8">
            <div className="text-center mb-8">
              <BrainIcon className="w-10 h-10 mb-4 mx-auto text-purple-600" />
              <h3 className="text-2xl font-bold gradient-text mb-2">
                Soft Skills
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
            </div>
            <div className="space-y-4">
              {softSkills.map((item, idx) => (
                <div key={idx} className="skill-item p-4 rounded-xl">
                  <div className="flex items-center">
                    <div className="gradient-dot mr-4"></div>
                    <span className="font-semibold text-gray-700">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 ml-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="glassmorphism-card border border-gray-200 animate-on-scroll fade-up from-right rounded-3xl p-8">
            <div className="text-center mb-8">
              <ToolsIcon className="w-10 h-10 mb-4 mx-auto text-indigo-600" />
              <h3 className="text-2xl font-bold gradient-text mb-2">
                Tools & Technologies
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
            </div>
            <div className="space-y-6">
              {Object.entries(toolsByCategory).map(([category, list], idx) => (
                <div key={idx}>
                  <h4 className="font-bold text-gray-700 mb-4 text-sm uppercase tracking-wide">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {list.map((tool, i) => (
                      <span
                        key={i}
                        className="tool-badge px-4 py-2 rounded-full text-sm font-semibold"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skill;
