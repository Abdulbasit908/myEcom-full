import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaArrowRight,
  FaSun,
  FaMoon,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";
import myContext from "../../context/Mycontext";
import { toast } from "react-toastify";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { setDoc, doc, Timestamp } from "firebase/firestore";
import { auth, fireDB, googleProvider } from "../../firebase/firebaseConfig";

const Siginup = () => {
  const context = useContext(myContext);
  const { mode, toggleMode, loading, setLoading } = context;
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Time helper (Industry Standard: Use ISO or Firestore Server Timestamp)
  const getPakistanTime = () => {
    return new Date().toLocaleString("en-PK", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      timeZone: "Asia/Karachi",
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!fullName || !email || !password) {
      return toast.error("All fields are required!");
    }

    // Password Strength Check
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      return toast.error("Password must be 8+ characters, include uppercase, lowercase, number and special character.");
    }

    setLoading(true);
    try {
      const usersCredential = await createUserWithEmailAndPassword(auth, email, password);

      const user = {
        name: fullName,
        uid: usersCredential.user.uid,
        email: usersCredential.user.email,
        role: "user", // Default role
        time: Timestamp.now(),
        date: getPakistanTime(),
      };

      const userRef = doc(fireDB, "users", usersCredential.user.uid);
      await setDoc(userRef, user);

      toast.success("Account created successfully!");
      
      // Cleanup
      setFullName("");
      setEmail("");
      setPassword("");
      setLoading(false);

      // Redirect to login page after successful signup
      navigate("/login", { replace: true });

    } catch (error) {
      setLoading(false);
      if (error.code === "auth/email-already-in-use") {
        toast.error("This email is already registered.");
      } else {
        toast.error(error.message);
      }
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);

      const user = {
        name: result.user.displayName,
        uid: result.user.uid,
        email: result.user.email,
        role: "user",
        time: Timestamp.now(),
        date: getPakistanTime(),
      };

      const userRef = doc(fireDB, "users", result.user.uid);
      await setDoc(userRef, user);

      toast.success("Google Signup Successful!");
      setLoading(false);
      
      // Google signup usually logs the user in automatically, 
      // so we can store in localStorage and go to Home
      localStorage.setItem('user', JSON.stringify(user));
      navigate("/", { replace: true });

    } catch (error) {
      setLoading(false);
      toast.error("Google Signup failed");
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 transition-colors duration-500 relative ${
      mode === "dark" ? "bg-[#111827]" : "bg-gray-50"
    }`}>
      
      {/* Theme Toggle */}
      <button
        onClick={toggleMode}
        type="button"
        className={`fixed top-6 right-6 p-3 rounded-full shadow-lg z-50 transition-all ${
          mode === "dark" ? "bg-gray-800 text-yellow-400" : "bg-white text-gray-800"
        }`}
      >
        {mode === "dark" ? <FaSun size={20} /> : <FaMoon size={20} />}
      </button>

      <div className={`max-w-5xl w-full flex flex-col md:flex-row rounded-2xl shadow-2xl overflow-hidden ${
        mode === "dark" ? "bg-gray-800 border border-gray-700" : "bg-white"
      }`}>
        
        {/* Left Side: Illustration Area */}
        <div className="hidden md:flex md:w-5/12 bg-blue-600 p-12 flex-col justify-between text-white relative overflow-hidden">
          <div className="z-10">
            <h2 className="text-4xl font-bold mb-6">Ecom<span className="text-blue-200">Store</span></h2>
            <h3 className="text-2xl font-semibold mb-4 text-blue-50">Start your shopping journey with us.</h3>
            <p className="text-blue-100 opacity-80 text-sm">Create an account to track orders and manage your profile.</p>
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-500 rounded-full opacity-40 blur-2xl"></div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-7/12 p-8 md:p-14">
          <div className="mb-8">
            <h2 className={`text-3xl font-extrabold ${mode === "dark" ? "text-white" : "text-gray-900"}`}>Create Account</h2>
            <p className={`mt-2 text-sm ${mode === "dark" ? "text-gray-400" : "text-gray-600"}`}>
              Already have an account? <Link to="/login" className="text-blue-500 font-bold hover:underline">Log in</Link>
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSignup}>
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
              <div className={`flex items-center px-4 py-3 rounded-xl border transition-all ${
                mode === "dark" ? "bg-gray-700 border-gray-600 focus-within:border-blue-500" : "bg-gray-50 border-gray-200 focus-within:border-blue-500"
              }`}>
                <FaUser className="text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className={`bg-transparent w-full outline-none text-sm ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
              <div className={`flex items-center px-4 py-3 rounded-xl border transition-all ${
                mode === "dark" ? "bg-gray-700 border-gray-600 focus-within:border-blue-500" : "bg-gray-50 border-gray-200 focus-within:border-blue-500"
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
                  placeholder="At least 8 characters"
                  className={`bg-transparent w-full outline-none text-sm ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-blue-500">
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full mt-4 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? "Creating Account..." : "Sign Up"} <FaArrowRight size={14} />
            </button>

            <div className="flex items-center gap-4 py-2">
              <div className="h-px bg-gray-200 grow opacity-30"></div>
              <span className="text-[10px] font-bold text-gray-400">OR JOIN WITH</span>
              <div className="h-px bg-gray-200 grow opacity-30"></div>
            </div>

            <button
              onClick={handleGoogleSignup}
              type="button"
              className={`w-full py-3 flex items-center justify-center gap-3 rounded-xl border font-bold text-sm transition-all ${
                mode === "dark" ? "bg-gray-800 border-gray-600 text-white hover:bg-gray-700" : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <FaGoogle className="text-red-500" /> Google
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Siginup;