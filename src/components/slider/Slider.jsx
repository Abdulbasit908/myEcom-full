import React, { useState, useEffect, useContext } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import myContext from '../../context/Mycontext';

const Slider = () => {
  // Accessing both slides and mode from context
  const { slides, mode } = useContext(myContext);
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className={`relative w-full h-[70vh] md:h-[80vh] overflow-hidden transition-colors duration-500 ${mode === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
      
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out transform 
            ${index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
        >
          {/* Background Image with optimized rendering */}
          <div 
            className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-5000 ease-linear"
            style={{ 
              backgroundImage: `url(${slide.img})`,
              transform: index === current ? 'scale(1.1)' : 'scale(1)' 
            }}
          />

          {/* Enhanced Gradient Overlay */}
          <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 
            ${mode === 'dark' 
              ? 'bg-linear-to-t from-gray-900 via-gray-900/40 to-transparent' 
              : 'bg-linear-to-t from-black/70 via-black/20 to-transparent'}`}>
            
            <div className="max-w-4xl text-center space-y-4">
              <h2 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-2xl animate-fade-in-down">
                {slide.title}
              </h2>
              <p className="text-lg md:text-2xl text-gray-200 font-light max-w-2xl mx-auto drop-shadow-lg">
                {slide.desc}
              </p>
              
              <button className="mt-8 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-full transition-all transform hover:scale-110 shadow-xl">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Modern Glassmorphism Controls */}
      <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
        <button
          onClick={prevSlide}
          className="pointer-events-auto p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/30 transition-all"
        >
          <FaChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="pointer-events-auto p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/30 transition-all"
        >
          <FaChevronRight size={24} />
        </button>
      </div>

      {/* Progress Indicators (Bottom Dots) */}
      <div className="absolute bottom-8 w-full flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 rounded-full 
              ${index === current ? 'w-10 h-2 bg-indigo-500' : 'w-2 h-2 bg-white/50 hover:bg-white'}`}
          />
        ))}
      </div>

      {/* Inline Animation Styles */}
      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Slider;