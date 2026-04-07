


// import { NavLink, Outlet, useLocation } from "react-router-dom";
// import "../../App.css";
// import { HomeIcon, FolderIcon, GradCapIcon } from "../../components/IconComponents";

// const AdminLayout = () => {
//   const location = useLocation();

//   const getPageTitle = () => {
//     if (location.pathname.includes("/admin/projects")) return "Projects";
//     if (location.pathname.includes("/admin/certificates")) return "Certificates";
//     return "Home Content";
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-100 font-sans">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white border-r border-gray-200 flex flex-col z-20">
//         <div className="px-6 py-8 border-b border-gray-100">
//           <h1 className="text-xl font-bold text-gray-800 tracking-tight">
//             Admin <span className="text-indigo-600">Panel</span>
//           </h1>
//         </div>

//         <nav className="flex-1 px-4 py-6 space-y-1">
//           <NavLink
//             to="/admin/home"
//             className={({ isActive }) =>
//               `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
//                 isActive
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//               }`
//             }
//           >
//             <HomeIcon className="mr-3 w-5 h-5" />
//             <span>Home Content</span>
//           </NavLink>

//           <NavLink
//             to="/admin/projects"
//             className={({ isActive }) =>
//               `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
//                 isActive
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//               }`
//             }
//           >
//             <FolderIcon className="mr-3 w-5 h-5" />
//             <span>Projects</span>
//           </NavLink>

//           <NavLink
//             to="/admin/certificates"
//             className={({ isActive }) =>
//               `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
//                 isActive
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//               }`
//             }
//           >
//             <GradCapIcon className="mr-3 w-5 h-5" />
//             <span>Certificates</span>
//           </NavLink>
//         </nav>

//         <div className="p-4 border-t border-gray-100 space-y-3">
//           <div className="flex items-center space-x-3 p-2 rounded-lg bg-gray-50">
//             <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
//               A
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="text-xs font-bold text-gray-900 truncate">Administrator</p>
//               <p className="text-[10px] text-gray-500 truncate">System Manager</p>
//             </div>
//           </div>
//           <button
//             onClick={() => {
//               localStorage.removeItem("adminToken");
//               window.location.href = "/admin/login";
//             }}
//             className="w-full px-4 py-2 text-xs font-bold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
//           >
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
//         {/* Top bar */}
//         <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
//           <div>
//             <h2 className="text-lg font-bold text-gray-800">
//               {getPageTitle()}
//             </h2>
//           </div>
//         </header>

//         <section className="flex-1 p-6 overflow-y-auto">
//           <Outlet />
//         </section>
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;



import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import "../../App.css";
import { 
  HomeIcon, 
  FolderIcon, 
  GradCapIcon, 
  CloseIcon // using as generic icon, or create a grid icon
} from "../../components/IconComponents";

// Simple Grid Icon for Dashboard
const DashboardIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" viewBox="0 0 24 24" 
    fill="none" stroke="currentColor" strokeWidth="2" 
    strokeLinecap="round" strokeLinejoin="round" 
    className={className}
  >
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname.includes("/admin/dashboard")) return "Dashboard Overview";
    if (location.pathname.includes("/admin/projects")) return "Projects";
    if (location.pathname.includes("/admin/certificates")) return "Certificates";
    if (location.pathname.includes("/admin/home")) return "Home Content";
    return "Admin Panel";
  };

  return (
    <div className="min-h-screen flex bg-gray-100 font-sans">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 flex flex-col z-40 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="px-6 py-8 border-b border-gray-100 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">
            Admin <span className="text-indigo-600">Panel</span>
          </h1>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <CloseIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          
          {/* --- NEW DASHBOARD BUTTON --- */}
          <NavLink
            to="/admin/dashboard"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors mb-4 shadow-sm ${
                isActive
                  ? "bg-slate-900 text-white shadow-md shadow-slate-300" 
                  : "bg-white border border-gray-100 text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <DashboardIcon className="mr-3 w-5 h-5" />
            <span>Dashboard</span>
          </NavLink>

          <div className="px-4 pb-2 pt-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Management</p>
          </div>

          <NavLink
            to="/admin/home"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <HomeIcon className="mr-3 w-5 h-5" />
            <span>Home Content</span>
          </NavLink>

          <NavLink
            to="/admin/projects"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <FolderIcon className="mr-3 w-5 h-5" />
            <span>Projects</span>
          </NavLink>

          <NavLink
            to="/admin/certificates"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <GradCapIcon className="mr-3 w-5 h-5" />
            <span>Certificates</span>
          </NavLink>
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-3">
          <button
            onClick={() => {
              localStorage.removeItem("adminToken");
              window.location.href = "/admin/login";
            }}
            className="w-full px-4 py-2 text-xs font-bold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden focus:outline-none"
              onClick={() => setSidebarOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
            <h2 className="text-lg font-bold text-gray-800">
              {getPageTitle()}
            </h2>
          </div>
        </header>

        <section className="flex-1 p-0 overflow-y-auto">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default AdminLayout;