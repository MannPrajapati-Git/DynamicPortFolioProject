// import React, { useEffect, useState } from "react";
// import { db } from "../firebase";
// import {
//   ref,
//   get,
//   set,
//   update,
//   onValue,
// } from "firebase/database";
// import "../App.css";

// const projects = [
//   {
//     id: 1,
//     title: "Portfolio Website",
//     subtitle: "React + Tailwind CSS",
//     description:
//       "A modern, responsive portfolio showcasing skills, projects, and experience with smooth scroll, animations, and a clean layout.",
//     link: "https://your-portfolio-link.com",
//   },
//   {
//     id: 2,
//     title: "GlamAura",
//     subtitle: "AI Fashion Stylist Assistant using ML & Body Profile Analysis",
//     description:
//       "An AI-powered fashion assistant that helps users pick outfits, get product suggestions, and explore styles based on body profile.",
//     link: "https://your-glamaura-link.com",
//   },
//   {
//     id: 3,
//     title: "Todo List App",
//     subtitle: "React + Context API + LocalStorage",
//     description:
//       "A user-friendly to-do list app with add, delete, complete, and filter features. All data is persisted using Context API.",
//     link: "https://your-todo-link.com",
//   },
// ];

// const ProjectCard = ({ id, title, subtitle, description, link }) => {
//   const [liked, setLiked] = useState(false);
//   const [likeCount, setLikeCount] = useState(0);

//   const likeRef = ref(db, `likes/project_${id}`);

//   useEffect(() => {
//     // Listen to changes
//     onValue(likeRef, (snapshot) => {
//       const data = snapshot.val();
//       if (data) {
//         setLikeCount(data.count || 0);
//       }
//     });
//   }, [likeRef]);

//   const toggleLike = async () => {
//     const snapshot = await get(likeRef);
//     const data = snapshot.val();
//     const currentCount = data?.count || 0;
//     const newLiked = !liked;
//     const newCount = newLiked ? currentCount + 1 : Math.max(0, currentCount - 1);

//     setLiked(newLiked);
//     setLikeCount(newCount);

//     if (data) {
//       await update(likeRef, {
//         count: newCount,
//       });
//     } else {
//       await set(likeRef, {
//         count: 1,
//       });
//     }
//   };

//   return (
//     <div className="project-card glass-effect border border-purple-400 p-6 rounded-2xl shadow-md flex flex-col justify-between transition-transform duration-300 hover:scale-105 w-full max-w-sm min-h-[360px]">
//       <div className="flex flex-col space-y-2 overflow-hidden">
//         <h2 className="text-xl font-bold text-black break-words">{title}</h2>
//         <h3 className="text-md font-semibold text-gray-600 break-words">{subtitle}</h3>
//         <p className="text-sm text-gray-700 break-words overflow-hidden">{description}</p>
//       </div>
//       <div className="flex justify-between items-center mt-6">
//         <a
//           href={link}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="gradient-button text-white px-4 py-2 rounded-full font-medium"
//         >
//           Visit
//         </a>
//         <div className="flex items-center space-x-3">
//           <button
//             onClick={toggleLike}
//             className={`like-button px-4 py-2 rounded-full font-semibold transition ${
//               liked
//                 ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
//                 : "bg-gray-200 text-black hover:bg-gray-300"
//             }`}
//           >
//             {liked ? "Liked ❤️" : "Like 🤍"}
//           </button>
//           <span className="text-sm font-medium text-black">
//             {likeCount} {likeCount === 1 ? "like" : "likes"}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ProjectCards = () => {
//   return (
//     <section id="projects" className="py-20 bg-white">
//       <h1 className="gradient-text text-3xl font-bold text-center animate-right text-black">
//         My Projects
//       </h1>
//       <h2 className="hero-role text-center animate-left">
//         From concept to creation
//       </h2>
//       <div className="w-16 h-1 bg-gradient-to-r animate-right from-indigo-400 to-purple-400 mx-auto rounded-full mb-12"></div>
//       <div className="flex flex-wrap justify-center animate-left gap-8 px-4 sm:px-8">
//         {projects.map((project) => (
//           <ProjectCard key={project.id} {...project} />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ProjectCards;



// import React, { useEffect, useState } from "react";
// import { db } from "../firebase";
// import {
//   ref,
//   get,
//   set,
//   update,
//   onValue,
// } from "firebase/database";
// import "../App.css";

// const projects = [
//   {
//     id: 1,
//     title: "MANN's PORTFOLIO",
//     subtitle: "Personal developer website showcasing my work and identity.",
//     description:
//       "A clean and responsive personal portfolio website built using React.js, Vite, Tailwind CSS, and Firebase. It showcases my skills, projects, and professional journey with modern UI, smooth transitions, and mobile-first design.",
//     link: "https://your-portfolio-link.com",
//   },
//   {
//     id: 2,
//     title: "GlamAura",
//     subtitle: "AI-based fashion assistant for personalized styling and shopping.",
//     description:
//       "An intelligent fashion assistant that recommends outfits and products based on the user’s preferences and physical features. GlamAura is powered by four unique AI tools—including a skin tone analyzer, face shape recognizer, body shape detector, and style matcher—working together to deliver deeply personalized fashion suggestions. The app combines a dynamic frontend with a Python-based AI backend and real-time image processing.",
//     link: "https://your-glamaura-link.com",
//   },
//   {
//   id: 3,
//   title: "ChatDost",
//   subtitle: "Friendly AI buddy for Hinglish conversations and assistance.",
//   description:
//     "ChatDost is an AI-powered companion designed to provide warm, culturally-aware, and helpful interactions. Built with a focus on smooth user experience, it understands Hinglish naturally—mixing Hindi and English just like daily conversations. Whether for learning, work, or casual chatting, ChatDost is available 24/7 to assist with genuine, friendly responses while ensuring privacy and trust.",
//   link: "https://your-chatdost-link.com",
// },
// {
//   id: 4,
//   title: "AI Health Prediction System",
//   subtitle: "Machine learning-powered system for early disease risk assessment.",
//   description:
//     "An intelligent healthcare solution built with Streamlit and Python that predicts the risk of Diabetes and Heart Disease using machine learning models like Logistic Regression, Random Forest, and SVM. The system provides real-time risk assessment, professional health recommendations, and a user-friendly medical-grade interface. It focuses on early detection, improved patient outcomes, and accessibility for healthcare support.[DeskTop View Only In Mobile Devices]",
//   link: "https://ai-hps.streamlit.app/",
// },
// ];

// const ProjectCard = ({ id, title, subtitle, description, link }) => {
//   const [liked, setLiked] = useState(false);
//   const [likeCount, setLikeCount] = useState(0);

//   const likeRef = ref(db, `likes/project_${id}`);

//   // Check localStorage on load
//   useEffect(() => {
//     const likedStatus = localStorage.getItem(`liked_project_${id}`);
//     if (likedStatus === "true") {
//       setLiked(true);
//     }

//     // Fetch like count from Firebase
//     onValue(likeRef, (snapshot) => {
//       const data = snapshot.val();
//       if (data && typeof data.count === "number") {
//         setLikeCount(data.count);
//       }
//     });
//   }, [id, likeRef]);

//   const toggleLike = async () => {
//     const alreadyLiked = localStorage.getItem(`liked_project_${id}`) === "true";
//     const snapshot = await get(likeRef);
//     const data = snapshot.val();
//     const currentCount = data?.count || 0;

//     let newCount;

//     if (!alreadyLiked) {
//       // Like action
//       newCount = currentCount + 1;
//       setLiked(true);
//       localStorage.setItem(`liked_project_${id}`, "true");
//     } else {
//       // Dislike action
//       newCount = Math.max(0, currentCount - 1);
//       setLiked(false);
//       localStorage.removeItem(`liked_project_${id}`);
//     }

//     if (data) {
//       await update(likeRef, {
//         count: newCount,
//       });
//     } else {
//       await set(likeRef, {
//         count: 1,
//       });
//     }
//   };

//   return (
//     <div className="project-card glass-effect border border-purple-400 p-6 rounded-2xl shadow-md flex flex-col justify-between transition-transform duration-300 hover:scale-105 w-full max-w-sm min-h-[360px]">
//       <div className="flex flex-col space-y-2 overflow-hidden">
//         <h1 className="hero-role text-xl font-bold text-black break-words">{title}</h1>
//         <h3 className="gradient-text text-md font-semibold text-gray-600 break-words">{subtitle}</h3>
//         <p className="text-sm text-gray-700 break-words overflow-hidden">{description}</p>
//       </div>
//       <div className="flex justify-between items-center mt-6">
//         <a
//           href={link}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="gradient-button text-white px-4 py-2 rounded-full font-medium"
//         >
//           Visit
//         </a>
//         <div className="flex items-center space-x-3">
//           <button
//             onClick={toggleLike}
//             className={`like-button px-4 py-2 rounded-full font-semibold transition ${
//               liked
//                 ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
//                 : "bg-gray-200 text-black hover:bg-gray-300"
//             }`}
//           >
//             {liked ? "Liked ❤️" : "Like 🤍"}
//           </button>
//           <span className="text-sm font-medium text-black">
//             {likeCount} {likeCount === 1 ? "like" : "likes"}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ProjectCards = () => {
//   return (
//     <section id="projects" className="py-20 bg-white">
//       <h1 className="gradient-text text-3xl font-bold text-center animate-right text-black">
//         My Projects
//       </h1>
//       <h2 className="hero-role text-center animate-left">
//         From concept to creation
//       </h2>
//       <div className="w-16 h-1 bg-gradient-to-r animate-right from-indigo-400 to-purple-400 mx-auto rounded-full mb-12"></div>
//       <div className="flex flex-wrap justify-center animate-left gap-8 px-4 sm:px-8">
//         {projects.map((project) => (
//           <ProjectCard key={project.id} {...project} />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ProjectCards;







import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, get, set, update, onValue } from "firebase/database";
import "../App.css";
import { HeartIcon } from "./IconComponents";

const ProjectCard = ({ id, title, subtitle, description, link }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  const likeRef = ref(db, `likes/project_${id}`);

  useEffect(() => {
    const likedStatus = localStorage.getItem(`liked_project_${id}`);
    if (likedStatus === "true") {
      setLiked(true);
    }

    onValue(likeRef, (snapshot) => {
      const data = snapshot.val();
      if (data && typeof data.count === "number") {
        setLikeCount(data.count);
      }
    });
  }, [id, likeRef]);

  const toggleLike = async () => {
    const alreadyLiked =
      localStorage.getItem(`liked_project_${id}`) === "true";
    const snapshot = await get(likeRef);
    const data = snapshot.val();
    const currentCount = data?.count || 0;

    let newCount;

    if (!alreadyLiked) {
      newCount = currentCount + 1;
      setLiked(true);
      localStorage.setItem(`liked_project_${id}`, "true");
    } else {
      newCount = Math.max(0, currentCount - 1);
      setLiked(false);
      localStorage.removeItem(`liked_project_${id}`);
    }

    if (data) {
      await update(likeRef, { count: newCount });
    } else {
      await set(likeRef, { count: newCount });
    }
  };

  return (
    <div className="project-card glass-effect border border-purple-400 p-6 rounded-2xl shadow-md flex flex-col justify-between transition-transform duration-300 hover:scale-105 w-full max-w-sm min-h-[360px]">
      <div className="flex flex-col space-y-2 overflow-hidden">
        <h1 className="hero-role text-xl font-bold text-black break-words">
          {title}
        </h1>
        <h3 className="gradient-text text-md font-semibold text-gray-600 break-words">
          {subtitle}
        </h3>
        <p className="text-sm text-gray-700 break-words overflow-hidden">
          {description}
        </p>
      </div>
      <div className="flex justify-between items-center mt-6">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-button text-white px-4 py-2 rounded-full font-medium"
        >
          Visit
        </a>
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleLike}
            className={`like-button px-4 py-2 rounded-full font-semibold transition ${
              liked
                ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            {liked ? (
              <span className="flex items-center">
                Liked <HeartIcon filled={true} className="w-4 h-4 ml-1" />
              </span>
            ) : (
              <span className="flex items-center">
                Like <HeartIcon filled={false} className="w-4 h-4 ml-1" />
              </span>
            )}
          </button>
          <span className="text-sm font-medium text-black">
            {likeCount} {likeCount === 1 ? "like" : "likes"}
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectCards = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/projects");
        const data = await res.json();
        setProjects(
          data.map((p) => ({
            id: p._id, // use Mongo _id for like key
            title: p.title,
            subtitle: p.subtitle,
            description: p.description,
            link: p.link,
          }))
        );
      } catch (err) {
        console.error("Error fetching projects", err);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-20 bg-white">
      <h1 className="gradient-text text-3xl font-bold text-center animate-right text-black">
        My Projects
      </h1>
      <h2 className="hero-role text-center animate-left">
        From concept to creation
      </h2>
      <div className="w-16 h-1 bg-gradient-to-r animate-right from-indigo-400 to-purple-400 mx-auto rounded-full mb-12"></div>
      <div className="flex flex-wrap justify-center animate-left gap-8 px-6 sm:px-12 lg:px-20">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectCards;


