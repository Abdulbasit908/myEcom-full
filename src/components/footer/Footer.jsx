import React, { useContext } from 'react';
import { Link } from 'react-router-dom'; // Link use karna zaroori hai
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import myContext from '../../context/Mycontext';

const Footer = () => {
  const { mode } = useContext(myContext);

  return (
    <footer className={`transition-colors duration-500 border-t ${
      mode === 'dark' 
        ? 'bg-[rgb(17,24,39)] text-gray-300 border-gray-800' 
        : 'bg-white text-gray-600 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <Link to={'/'} className="text-2xl font-bold flex items-center gap-2">
              <span className={mode === 'dark' ? 'text-white' : 'text-gray-900'}>Ecom</span>
              <span className="text-blue-500">Store</span>
            </Link>
            <p className="text-sm leading-relaxed italic">
              "Quality is not an act, it is a habit." Delivering premium products right to your doorstep.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className={`font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to={'/'} className="hover:text-blue-500 transition">Home</Link></li>
              <li><Link to={'/products'} className="hover:text-blue-500 transition">All Products</Link></li>
              <li><Link to={'/order'} className="hover:text-blue-500 transition">My Orders</Link></li>
              <li><Link to={'/cart'} className="hover:text-blue-500 transition">Cart</Link></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className={`font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Contact & Support</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" /> support@ecomstore.dev
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-blue-500" /> +92 300 0000000
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-500" /> Karachi, Pakistan
              </li>
            </ul>
          </div>

          {/* Column 4: Social Presence */}
          <div>
            <h3 className={`font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Connect With Us</h3>
            <div className="flex gap-4">
              <SocialIcon icon={<FaFacebookF />} mode={mode} link="#" />
              <SocialIcon icon={<FaTwitter />} mode={mode} link="#" />
              <SocialIcon icon={<FaInstagram />} mode={mode} link="#" />
              <SocialIcon icon={<FaGithub />} mode={mode} link="your-github-profile" />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs ${
          mode === 'dark' ? 'border-gray-800' : 'border-gray-100'
        }`}>
          <p>© {new Date().getFullYear()} EcomStore. Built by <span className="text-blue-500 font-bold">Abdul Basit</span></p>
          <div className="flex gap-6">
            <span className="hover:text-blue-500 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-blue-500 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon, mode, link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className={`p-2 rounded-lg transition-all transform hover:scale-110 ${
    mode === 'dark' 
      ? 'bg-gray-800 text-gray-400 hover:bg-blue-600 hover:text-white' 
      : 'bg-gray-100 text-gray-600 hover:bg-blue-500 hover:text-white'
  }`}>
    {icon}
  </a>
);

export default Footer;