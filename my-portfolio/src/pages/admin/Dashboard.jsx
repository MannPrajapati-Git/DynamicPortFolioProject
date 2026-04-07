// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { 
//   FolderIcon, 
//   GradCapIcon, 
//   CodeIcon, 
//   ToolsIcon,
//   HomeIcon 
// } from "../../components/IconComponents";

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({
//     projects: 0,
//     certificates: 0,
//     skills: 0,
//     tools: 0,
//     experience: 0
//   });
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const [projRes, certRes, skillRes, toolRes, expRes] = await Promise.all([
//           fetch("http://localhost:5000/api/projects"),
//           fetch("http://localhost:5000/api/certificates"),
//           fetch("http://localhost:5000/api/skills"),
//           fetch("http://localhost:5000/api/tools"),
//           fetch("http://localhost:5000/api/experiences"),
//         ]);

//         const [proj, cert, skill, tool, exp] = await Promise.all([
//           projRes.json().catch(() => []),
//           certRes.json().catch(() => []),
//           skillRes.json().catch(() => []),
//           toolRes.json().catch(() => []),
//           expRes.json().catch(() => []),
//         ]);

//         setStats({
//           projects: Array.isArray(proj) ? proj.length : 0,
//           certificates: Array.isArray(cert) ? cert.length : 0,
//           skills: Array.isArray(skill) ? skill.length : 0,
//           tools: Array.isArray(tool) ? tool.length : 0,
//           experience: Array.isArray(exp) ? exp.length : 0,
//         });
//       } catch (error) {
//         console.error("Dashboard fetch error:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchStats();
//   }, []);

//   if (isLoading) {
//     return <div className="p-8 text-gray-400 italic text-sm">Loading analytics...</div>;
//   }

//   return (
//     <div className="p-8 space-y-8 max-w-6xl mx-auto animate-fade-in">
    

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
//         {/* Projects Card */}
//         <div 
//           onClick={() => navigate('/admin/projects')}
//           className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all cursor-pointer group"
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Total Projects</p>
//               <h3 className="text-4xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
//                 {stats.projects}
//               </h3>
//             </div>
//             <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
//               <FolderIcon className="w-6 h-6" />
//             </div>
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
//             <span className="text-xs text-gray-500">Portfolio Items</span>
//             <span className="text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">Manage Projects →</span>
//           </div>
//         </div>

//         {/* Certificates Card */}
//         <div 
//           onClick={() => navigate('/admin/certificates')}
//           className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 transition-all cursor-pointer group"
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Certifications</p>
//               <h3 className="text-4xl font-bold text-slate-800 group-hover:text-purple-600 transition-colors">
//                 {stats.certificates}
//               </h3>
//             </div>
//             <div className="p-3 bg-purple-50 rounded-xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
//               <GradCapIcon className="w-6 h-6" />
//             </div>
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
//             <span className="text-xs text-gray-500">Achievements</span>
//             <span className="text-xs font-bold text-purple-600 group-hover:translate-x-1 transition-transform">Manage Certs →</span>
//           </div>
//         </div>

//         {/* Skills Card */}
//         <div 
//           onClick={() => navigate('/admin/home')}
//           className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-pink-200 transition-all cursor-pointer group"
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Technical Skills</p>
//               <h3 className="text-4xl font-bold text-slate-800 group-hover:text-pink-600 transition-colors">
//                 {stats.skills}
//               </h3>
//             </div>
//             <div className="p-3 bg-pink-50 rounded-xl text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
//               <CodeIcon className="w-6 h-6" />
//             </div>
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
//             <span className="text-xs text-gray-500">Competencies</span>
//             <span className="text-xs font-bold text-pink-600 group-hover:translate-x-1 transition-transform">Manage Skills →</span>
//           </div>
//         </div>

//         {/* Tools Card */}
//         <div 
//           onClick={() => navigate('/admin/home')}
//           className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer group"
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Tools Stack</p>
//               <h3 className="text-4xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
//                 {stats.tools}
//               </h3>
//             </div>
//             <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
//               <ToolsIcon className="w-6 h-6" />
//             </div>
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
//             <span className="text-xs text-gray-500">Software & Frameworks</span>
//             <span className="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">Manage Tools →</span>
//           </div>
//         </div>

//         {/* Experience Card */}
//         <div 
//           onClick={() => navigate('/admin/home')}
//           className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-emerald-200 transition-all cursor-pointer group"
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Experience</p>
//               <h3 className="text-4xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
//                 {stats.experience}
//               </h3>
//             </div>
//             <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
//               <GradCapIcon className="w-6 h-6" />
//             </div>
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
//             <span className="text-xs text-gray-500">Timeline Entries</span>
//             <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">Manage Exp →</span>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FolderIcon, 
  GradCapIcon, 
  CodeIcon, 
  ToolsIcon
} from "../../components/IconComponents";

// 👇 IMPORT THE AUTOMATIC URL CONFIG
import { API_URL } from "../../helper/api"; 

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    projects: 0,
    certificates: 0,
    skills: 0,
    tools: 0,
    experience: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        console.log("Fetching data from:", API_URL); // Debugging check

        // 👇 UPDATED: Uses dynamic API_URL instead of localhost string
        const [projRes, certRes, skillRes, toolRes, expRes] = await Promise.all([
          fetch(`${API_URL}/projects`),
          fetch(`${API_URL}/certificates`),
          fetch(`${API_URL}/skills`),
          fetch(`${API_URL}/tools`),
          fetch(`${API_URL}/experiences`),
        ]);

        const [proj, cert, skill, tool, exp] = await Promise.all([
          projRes.json().catch(() => []),
          certRes.json().catch(() => []),
          skillRes.json().catch(() => []),
          toolRes.json().catch(() => []),
          expRes.json().catch(() => []),
        ]);

        setStats({
          projects: Array.isArray(proj) ? proj.length : 0,
          certificates: Array.isArray(cert) ? cert.length : 0,
          skills: Array.isArray(skill) ? skill.length : 0,
          tools: Array.isArray(tool) ? tool.length : 0,
          experience: Array.isArray(exp) ? exp.length : 0,
        });
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
         <div className="text-gray-400 italic text-sm animate-pulse">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 max-w-6xl mx-auto border-gray-100 animate-fade-in">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h2>
        <p className="text-sm text-gray-500">Real-time statistics of your portfolio content.</p>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Projects Card */}
        <div 
          onClick={() => navigate('/admin/projects')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-indigo-200 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Total Projects</p>
              <h3 className="text-4xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                {stats.projects}
              </h3>
            </div>
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <FolderIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500">Portfolio Items</span>
            <span className="text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">Manage Projects →</span>
          </div>
        </div>

        {/* Certificates Card */}
        <div 
          onClick={() => navigate('/admin/certificates')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-purple-200 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Certifications</p>
              <h3 className="text-4xl font-bold text-slate-800 group-hover:text-purple-600 transition-colors">
                {stats.certificates}
              </h3>
            </div>
            <div className="p-3 bg-purple-50 rounded-xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <GradCapIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500">Achievements</span>
            <span className="text-xs font-bold text-purple-600 group-hover:translate-x-1 transition-transform">Manage Certs →</span>
          </div>
        </div>

        {/* Skills Card */}
        <div 
          onClick={() => navigate('/admin/home')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-pink-200 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Technical Skills</p>
              <h3 className="text-4xl font-bold text-slate-800 group-hover:text-pink-600 transition-colors">
                {stats.skills}
              </h3>
            </div>
            <div className="p-3 bg-pink-50 rounded-xl text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <CodeIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500">Competencies</span>
            <span className="text-xs font-bold text-pink-600 group-hover:translate-x-1 transition-transform">Manage Skills →</span>
          </div>
        </div>

        {/* Tools Card */}
        <div 
          onClick={() => navigate('/admin/home')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Tools Stack</p>
              <h3 className="text-4xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                {stats.tools}
              </h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <ToolsIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500">Software & Frameworks</span>
            <span className="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">Manage Tools →</span>
          </div>
        </div>

        {/* Experience Card */}
        <div 
          onClick={() => navigate('/admin/home')}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-emerald-200 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Experience</p>
              <h3 className="text-4xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                {stats.experience}
              </h3>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <GradCapIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500">Timeline Entries</span>
            <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">Manage Exp →</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;