import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import myContext from "./../../context/Mycontext";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { mode, toggleMode } = useContext(myContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart);

  // Local Storage se user check karein
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === "Admin";

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart"); // Cart bhi clear kar dein logout par
    navigate("/login", { replace: true });
    setIsOpen(false);
  };

  const hoverClass = "hover:text-blue-500 transition-colors duration-300 cursor-pointer";

  return (
    <div
      className={`fixed top-0 left-0 w-full shadow-sm z-50 backdrop-blur-md transition-colors duration-500 border-b
      ${mode === "light" 
        ? "bg-white/80 border-gray-100 text-gray-900" 
        : "bg-gray-900/90 border-gray-800 text-white"}`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* --- LOGO --- */}
        <Link to="/" className="text-2xl font-extrabold tracking-tighter">
          Ecom<span className="text-blue-500">Store</span>
        </Link>

        {/* --- DESKTOP NAVIGATION --- */}
        <ul className="hidden md:flex items-center space-x-8 text-sm font-semibold uppercase tracking-wider">
          <li><Link to="/" className={hoverClass}>Home</Link></li>
          <li><Link to="/products" className={hoverClass}>Products</Link></li>
          
          {/* Orders sirf logged in user ko dikhega */}
          {user?.role=== 'Admin'? null : <li><Link to="/order" className={hoverClass}>Order</Link></li>}

          {/* Admin Dashboard sirf Admin ko dikhega */}
          {user?.role === "Admin" && (
            <li><Link to="/admin-dashboard" className={hoverClass}>Admin</Link></li>
          )}

          {/* Conditional Login/Logout */}
          {user ? (
            <li onClick={handleLogout} className="text-red-500 hover:text-red-400 cursor-pointer">
              Logout
            </li>
          ) : (
            <li><Link to="/login" className="text-blue-600 hover:text-blue-500">Login</Link></li>
          )}
        </ul>

        {/* --- RIGHT ACTIONS --- */}
        <div className="flex items-center space-x-3 md:space-x-5">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleMode}
            className={`p-2.5 rounded-xl transition-all active:scale-90 ${
              mode === "light" ? "bg-gray-100 text-gray-600" : "bg-gray-800 text-yellow-400"
            }`}
          >
            {mode === "light" ? <FaMoon size={18} /> : <FaSun size={18} />}
          </button>

          {/* Cart Icon */}
          <Link to="/cart" className="relative p-2 group">
            <FaShoppingCart className={`text-xl ${hoverClass}`} />
            {
              cartItems.length>0?
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg border-2 border-inherit">
              {cartItems.length}
            </span>:
              null
            }
            
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-2xl transition-transform active:scale-90"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* --- MOBILE DROPDOWN --- */}
      <div 
        className={`absolute top-full left-0 w-full transition-all duration-300 overflow-hidden md:hidden ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } ${mode === "light" ? "bg-white border-b shadow-xl" : "bg-gray-900 border-b border-gray-800 shadow-2xl"}`}
      >
        <ul className="flex flex-col space-y-1 p-6 font-bold uppercase text-sm tracking-widest">
          <li><Link to="/" onClick={() => setIsOpen(false)} className="block py-3">Home</Link></li>
          <li><Link to="/products" onClick={() => setIsOpen(false)} className="block py-3">Products</Link></li>
          
          {user && <li><Link to="/order" onClick={() => setIsOpen(false)} className="block py-3">Order</Link></li>}
          
          {user?.role === "Admin" && (
            <li><Link to="/admin-dashboard" onClick={() => setIsOpen(false)} className="block py-3 text-blue-500">Admin Dashboard</Link></li>
          )}

          <div className="border-t border-gray-100 dark:border-gray-800 mt-2 pt-2">
            {user ? (
              <button onClick={handleLogout} className="w-full text-left py-3 text-red-500">Logout</button>
            ) : (
              <Link to="/login" onClick={() => setIsOpen(false)} className="block py-3 text-blue-600">Login</Link>
            )}
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;