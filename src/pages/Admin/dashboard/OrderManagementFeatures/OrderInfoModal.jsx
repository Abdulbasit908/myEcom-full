import React, { useContext } from "react";
import {
  FaTimes,
  FaBoxOpen,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";
import myContext from "../../../../context/Mycontext";

const OrderInfoModal = ({ isOpen, onClose, order }) => {
  const { mode } = useContext(myContext);

  if (!isOpen || !order) return null;

  // Real-time calculation of total amount
  const totalAmount =
    order.cartItems?.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    ) || 0;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      style={{ zIndex: 9999 }}
      onClick={onClose}
    >
      <div
        className={`w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl transform transition-all animate-slide-up ${
          mode === "dark"
            ? "bg-gray-800 text-white border border-gray-700"
            : "bg-white text-gray-900"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* --- Header --- */}
        <div
          className={`p-6 border-b flex justify-between items-center ${
            mode === "dark"
              ? "border-gray-700 bg-gray-900/40"
              : "border-gray-100 bg-gray-50/50"
          }`}
        >
          <div>
            <h2 className="text-xl font-bold">Order Summary</h2>
            <p className="text-[10px] text-blue-500 font-mono font-bold mt-1 tracking-wider uppercase">
              ID: {order.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-500 hover:text-white rounded-full transition-all duration-300"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* --- Content Body --- */}
        <div className="p-6 space-y-6 max-h-[65vh] overflow-y-auto custom-scrollbar">
          {/* Section: Items Purchased */}
          <div>
            <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">
              <FaBoxOpen className="text-blue-500" /> Items Purchased
            </h3>
            <div className="space-y-3">
              {order.cartItems?.map((item, index) => (
                <div
                  key={index}
                  className={`flex gap-4 items-center p-3 rounded-2xl border ${
                    mode === "dark"
                      ? "bg-gray-900/40 border-gray-700"
                      : "bg-gray-50 border-gray-100"
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-bold text-sm line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-xs opacity-60">
                      Qty: {item.quantity} × Rs. {item.price}
                    </p>
                  </div>
                  <p className="font-bold text-blue-500 text-sm">
                    Rs. {item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Shipping & Contact (Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Delivery Address */}
            <div
              className={`p-4 rounded-2xl border-2 border-dashed ${
                mode === "dark"
                  ? "border-gray-700 bg-gray-900/20"
                  : "border-gray-100 bg-gray-50"
              }`}
            >
              <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                <FaMapMarkerAlt className="text-red-500" /> Address Info
              </h4>
              <p className="text-sm font-bold mb-1 flex items-center gap-2">
                <FaUser size={12} className="opacity-50" />{" "}
                {order.addressInfo?.name || "No Name"}
              </p>
              <p className="text-xs leading-relaxed opacity-80">
                {order.addressInfo?.address || "No Address Provided"} <br />
                <span className="font-mono mt-1 block">
                  Pincode: {order.addressInfo?.pincode || "N/A"}
                </span>
              </p>
            </div>

            {/* Contact Details (Fixing Missing Info) */}
            <div
              className={`p-4 rounded-2xl border-2 border-dashed ${
                mode === "dark"
                  ? "border-gray-700 bg-gray-900/20"
                  : "border-gray-100 bg-gray-50"
              }`}
            >
              <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                <FaPhoneAlt className="text-green-500" size={10} /> Contact Info
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <FaEnvelope className="text-blue-500 opacity-70" />
                  {/* Fix: Email is in main order object */}
                  <span className="truncate">
                    {order.email || "Email Not Found"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <FaPhoneAlt className="text-green-500 opacity-70" />
                  {/* Fix: Key name is phoneNumber inside addressInfo */}
                  <span>
                    {order.addressInfo?.phoneNumber || "Phone Not Found"}
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-500/10">
                <p className="text-[10px] opacity-50 uppercase font-bold tracking-tighter">
                  Method: {order.paymentMethod}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Footer --- */}
        <div className="p-6 bg-linear-to-r from-blue-600 to-blue-800 text-white flex justify-between items-center">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest opacity-80">
              Net Amount
            </span>
            <span className="text-xs opacity-90 italic">
              Payment: COD / Paid
            </span>
          </div>
          <span className="text-3xl font-black tracking-tighter">
            Rs. {totalAmount}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderInfoModal;
