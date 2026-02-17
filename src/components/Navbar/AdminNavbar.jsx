import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaSignOutAlt, FaHome, FaUserCircle } from "react-icons/fa";
import myContext from "../../context/Mycontext";

const AdminNavbar = () => {
  const { mode, toggleMode } = useContext(myContext);
  const navigate = useNavigate();

  // Local Storage se Admin ki info nikaalein
  const admin = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    navigate("/login", { replace: true });
  };

  return (
    <div
      className={`fixed top-0 left-0 w-full shadow-sm z-50 border-b transition-colors duration-500 ${
        mode === "light" 
          ? "bg-white/80 border-gray-100 text-gray-900 backdrop-blur-md" 
          : "bg-gray-900/90 border-gray-800 text-white backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
        
        {/* Left Section: Branding */}
        <div className="flex items-center gap-3">
          <Link to="/admin-dashboard" className="text-xl font-black tracking-tighter flex items-center gap-2">
            <span className="bg-blue-600 text-white px-2 py-0.5 rounded-lg">E</span>
            <span className="hidden xs:block">Admin<span className="text-blue-500">Panel</span></span>
          </Link>
          
          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2 hidden md:block"></div>
          
          {/* Status Indicator */}
          <div className="hidden md:flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">System Online</span>
          </div>
        </div>
        <Link to="/" className="font-bold">User Dashboard</Link>
        {/* Right Section: Actions & Profile */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleMode}
            title="Toggle Theme"
            className={`p-2 rounded-lg transition-all active:scale-95 ${
              mode === "light" ? "bg-gray-100 text-gray-600 hover:bg-gray-200" : "bg-gray-800 text-yellow-400 hover:bg-gray-700"
            }`}
          >
            {mode === "light" ? <FaMoon size={16} /> : <FaSun size={16} />}
          </button>

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>

          {/* Admin Identity */}
          <div className="flex items-center gap-3 pl-2">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-bold leading-none">{admin?.name || 'Admin'}</span>
              <span className="text-[10px] text-blue-500 font-medium">Administrator</span>
            </div>
            <FaUserCircle size={32} className="text-gray-400" />
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-500 bg-red-50 dark:bg-red-900/10 px-3 py-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 transition-all"
          >
            <FaSignOutAlt className="group-hover:translate-x-0.5 transition-transform" /> 
            <span className="hidden lg:inline">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default AdminNavbar;