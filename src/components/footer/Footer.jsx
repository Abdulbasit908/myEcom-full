import React, { useContext } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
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
            <h2 className="text-2xl font-bold">
              <span className={mode === 'dark' ? 'text-white' : 'text-gray-900'}>Ecom</span>
              <span className="text-blue-500">Store</span>
            </h2>
            <p className="text-sm leading-relaxed">
              Elevating your shopping experience with premium quality products and world-class service. Your satisfaction is our priority.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className={`font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-blue-500 transition">Home</a></li>
              <li><a href="/products" className="hover:text-blue-500 transition">Products</a></li>
              <li><a href="/order" className="hover:text-blue-500 transition">Orders</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className={`font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-500" /> 123 Tech Avenue, Silicon Valley
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-blue-500" /> +1 (555) 000-1234
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" /> support@ecomstore.com
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className={`font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Follow Us</h3>
            <div className="flex gap-4">
              <SocialIcon icon={<FaFacebookF />} mode={mode} />
              <SocialIcon icon={<FaTwitter />} mode={mode} />
              <SocialIcon icon={<FaInstagram />} mode={mode} />
              <SocialIcon icon={<FaLinkedinIn />} mode={mode} />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`mt-12 pt-8 border-t text-center text-xs ${
          mode === 'dark' ? 'border-gray-800' : 'border-gray-100'
        }`}>
          <p>© {new Date().getFullYear()} EcomStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Sub-component for Social Icons to keep it clean
const SocialIcon = ({ icon, mode }) => (
  <button className={`p-2 rounded-lg transition-all transform hover:scale-110 ${
    mode === 'dark' 
      ? 'bg-gray-800 text-gray-400 hover:bg-blue-600 hover:text-white' 
      : 'bg-gray-100 text-gray-600 hover:bg-blue-500 hover:text-white'
  }`}>
    {icon}
  </button>
);

export default Footer;