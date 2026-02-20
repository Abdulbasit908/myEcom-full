import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaGoogle, FaArrowRight, FaSun, FaMoon, FaEye, FaEyeSlash } from 'react-icons/fa';
import myContext from '../../context/Mycontext';
import { toast } from 'react-toastify';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, fireDB } from '../../firebase/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

const Login = () => {
  const context = useContext(myContext);
  const { mode, toggleMode, loading, setLoading } = context;
  
  const navigate = useNavigate();

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // --- 1. EMAIL/PASSWORD LOGIN ---
  const handleLogin = async (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      return toast.error("Please fill in all fields");
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Check user role in Firestore
      const userDoc = await getDoc(doc(fireDB, "users", user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        localStorage.setItem('user', JSON.stringify(userData)); // Store user info
        
        toast.success("Login Successful!");
        setLoading(false);
        
        // Redirect logic
        if (userData.role === 'Admin') {
          navigate('/admin-dashboard', { replace: true });
        } else {
          navigate('/', { replace: true });
        }
      } else {
        setLoading(false);
        toast.error("User data not found in database.");
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found') {
        toast.error("Invalid email or password.");
      } else {
        toast.error("Login failed. Please try again.");
      }
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 transition-colors duration-500 relative ${
      mode === 'dark' ? 'bg-[#111827]' : 'bg-gray-50'
    }`}>
      
      {/* Theme Toggle */}
      <button 
        type="button"
        onClick={toggleMode}
        className={`fixed top-6 right-6 p-3 rounded-full shadow-lg z-50 transition-all ${
          mode === 'dark' ? 'bg-gray-800 text-yellow-400' : 'bg-white text-gray-800'
        }`}
      >
        {mode === 'dark' ? <FaSun size={20} /> : <FaMoon size={20} />}
      </button>

      <div className={`max-w-5xl w-full flex flex-col md:flex-row rounded-2xl shadow-2xl overflow-hidden ${
        mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white'
      }`}>
        
        {/* Left Side: Branding */}
        <div className="hidden md:flex md:w-5/12 bg-blue-600 p-12 flex-col justify-between text-white relative overflow-hidden">
          <div className="z-10">
            <h2 className="text-4xl font-bold mb-6">Welcome<span className="text-blue-200"> Back</span></h2>
            <p className="text-blue-100 opacity-90">Login to access your orders and account settings.</p>
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-500 rounded-full opacity-40 blur-2xl"></div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-7/12 p-8 md:p-14">
          <div className="mb-8">
            <h2 className={`text-3xl font-extrabold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Login</h2>
            <p className={`mt-2 text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              New here? <Link to="/signup" className="text-blue-500 font-bold hover:underline">Create an account</Link>
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
              <div className={`flex items-center px-4 py-3 rounded-xl border transition-all ${
                mode === 'dark' ? 'bg-gray-700 border-gray-600 focus-within:border-blue-500' : 'bg-gray-50 border-gray-200 focus-within:border-blue-500'
              }`}>
                <FaEnvelope className="text-gray-400 mr-3" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  className={`bg-transparent w-full outline-none text-sm ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Password</label>
              <div className={`flex items-center px-4 py-3 rounded-xl border transition-all ${
                mode === 'dark' ? 'bg-gray-700 border-gray-600 focus-within:border-blue-500' : 'bg-gray-50 border-gray-200 focus-within:border-blue-500'
              }`}>
                <FaLock className="text-gray-400 mr-3" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`bg-transparent w-full outline-none text-sm ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button 
              disabled={loading}
              type="submit"
              className="w-full mt-4 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-blue-500/30 transition-all hover:bg-blue-700 disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? "Logging in..." : "Login"} <FaArrowRight size={14}/>
            </button>

            <div className="flex items-center gap-4 py-2">
               <div className="h-px bg-gray-200 grow opacity-30"></div>
               <span className="text-[10px] font-bold text-gray-400">OR LOGIN WITH</span>
               <div className="h-px bg-gray-200 grow opacity-30"></div>
            </div>

            {/* Google Button - Disabled Coming Soon */}
            <button
              disabled={true}
              type="button"
              className={`w-full py-3 flex items-center justify-center gap-3 rounded-xl border font-bold text-sm transition-all opacity-60 cursor-not-allowed ${
                mode === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-400' : 'bg-gray-100 border-gray-200 text-gray-400'
              }`}
            >
              <FaGoogle className="grayscale" /> Google (Coming Soon)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;