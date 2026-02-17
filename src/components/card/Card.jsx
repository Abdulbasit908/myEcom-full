import React, { useContext } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import myContext from "../../context/Mycontext";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { toast } from "react-toastify";

const Card = ({ item }) => {
  const { mode } = useContext(myContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Destructuring for cleaner code
  const { imageUrl, title, price, id } = item;

  // Add to Cart Function
  const addCart = (product) => {
    dispatch(addToCart(product));
    toast.success("Added to cart");
  };

  return (
    <div
      className={`min-w-70 md:min-w-75 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300 snap-start
      ${mode === "dark" ? "bg-gray-800 border border-gray-700" : "bg-white"}`}
    >
      {/* Product Image - Clickable for Info Page */}
      <div 
        className="relative cursor-pointer h-48 overflow-hidden"
        onClick={() => navigate(`/productinfo/${id}`)}
      >
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover" 
        />
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation(); // Image click (navigation) ko rokne ke liye
            toast.info("Coming Soon: Wishlist!");
          }}
          className={`absolute top-3 right-3 p-2 rounded-full shadow transition
          ${mode === "dark" ? "bg-gray-700 text-white hover:bg-red-500" : "bg-white text-gray-600 hover:bg-red-500 hover:text-white"}`}
        >
          <FaHeart />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3
          onClick={() => navigate(`/productinfo/${id}`)}
          className={`text-lg font-semibold truncate cursor-pointer hover:text-indigo-500 transition-colors ${
            mode === "dark" ? "text-white" : "text-gray-800"
          }`}
        >
          {title}
        </h3>

        <p className={`font-bold mt-2 ${mode === "dark" ? "text-indigo-400" : "text-indigo-600"}`}>
          Rs {price}
        </p>

        {/* Add to Cart Button */}
        <button
          onClick={() => addCart(item)}
          className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition font-medium
          ${mode === "dark" ? "bg-indigo-500 hover:bg-indigo-400 text-white" : "bg-indigo-600 hover:bg-indigo-700 text-white"}`}
        >
          <FaShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Card;