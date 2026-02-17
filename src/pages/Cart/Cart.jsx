import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaArrowRight, FaShoppingBag, FaUserShield } from 'react-icons/fa'; // FaUserShield added
import myContext from '../../context/Mycontext';
import Layout from '../../components/Layout/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { deleteFromCart, incrementQuantity, decrementQuantity } from '../../redux/cartSlice';
import { toast } from 'react-toastify';

const Cart = () => {
  const { mode } = useContext(myContext);
  const dispatch = useDispatch();
  
  // Get User from LocalStorage to check role
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === "Admin";

  // Redux store se cart items uthayein
  const cartItems = useSelector((state) => state.cart);

  // Logic for Totals
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 10.00 : 0;
  const total = subtotal + shipping;

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleDelete = (item) => {
    dispatch(deleteFromCart(item));
    toast.success("Removed from cart");
  };

  return (
    <Layout>
      <div className={`min-h-screen py-12 transition-colors duration-500 ${
        mode === 'dark' ? 'bg-[rgb(17,24,39)] text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h1 className="text-3xl font-extrabold mb-10 flex items-center gap-3 mt-8">
            <FaShoppingBag className="text-blue-500" /> Your Shopping Cart
          </h1>

          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* --- LEFT: Item List --- */}
            <div className="flex-2 space-y-6">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div 
                    key={item.id} 
                    className={`flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl shadow-sm border transition-all ${
                      mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                    }`}
                  >
                    {/* Image */}
                    <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-gray-100">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    </div>

                    {/* Details */}
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className={`text-sm mt-1 ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        Category: <span className="font-bold uppercase text-[10px]">{item.category}</span>
                      </p>
                      <p className="text-blue-500 font-extrabold mt-2">${item.price}</p>
                    </div>

                    {/* Quantity Control */}
                    <div className={`flex items-center rounded-lg border ${
                      mode === 'dark' ? 'border-gray-600 bg-gray-900' : 'border-gray-200 bg-gray-50'
                    }`}>
                      <button 
                        onClick={() => dispatch(decrementQuantity(item.id))}
                        className="p-2 hover:text-blue-500 transition"
                      >
                        <FaMinus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => dispatch(incrementQuantity(item.id))}
                        className="p-2 hover:text-blue-500 transition"
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>

                    {/* Remove */}
                    <button 
                      onClick={() => handleDelete(item)}
                      className={`p-3 rounded-xl transition-colors ${
                        mode === 'dark' ? 'text-gray-500 hover:bg-gray-700 hover:text-red-400' : 'text-gray-400 hover:bg-red-50 hover:text-red-500'
                      }`}
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-dashed border-gray-300 dark:border-gray-600">
                  <p className="text-gray-500 text-lg">Empty cart? Time for some retail therapy!</p>
                  <Link to="/products" className="text-blue-500 font-bold mt-4 inline-block hover:underline">Start Shopping</Link>
                </div>
              )}
            </div>

            {/* --- RIGHT: Summary Card --- */}
            <div className="flex-1">
              <div className={`sticky top-28 p-8 rounded-3xl shadow-xl transition-all ${
                mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white'
              }`}>
                <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                
                <div className="space-y-4 text-sm font-medium">
                  <div className="flex justify-between">
                    <span className={mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className={`border-t pt-4 flex justify-between text-lg font-extrabold ${
                    mode === 'dark' ? 'border-gray-700 text-white' : 'border-gray-100 text-gray-900'
                  }`}>
                    <span>Total</span>
                    <span className="text-blue-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* --- ADMIN RESTRICTION LOGIC --- */}
                {isAdmin ? (
                  <div className="mt-8 space-y-4">
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl flex items-start gap-3">
                      <FaUserShield className="text-orange-500 shrink-0 mt-1" />
                      <p className="text-xs text-orange-700 dark:text-orange-300 leading-relaxed">
                        <strong>Admin Access:</strong> You are logged in as an administrator. To maintain clean sales records, admins cannot place orders. Please use a customer account for purchasing.
                      </p>
                    </div>
                    <Link to="/admin-dashboard">
                      <button className="w-full py-4 bg-gray-900 dark:bg-white dark:text-gray-900 text-white font-bold rounded-xl shadow-lg transition-transform active:scale-95">
                        Back to Dashboard
                      </button>
                    </Link>
                  </div>
                ) : (
                  <Link to={cartItems.length > 0 ? "/checkout" : "#"}>
                    <button 
                      disabled={cartItems.length === 0}
                      className={`w-full mt-8 py-4 font-bold rounded-xl flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-lg ${
                        cartItems.length > 0 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30' 
                        : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      }`}
                    >
                      Checkout Now <FaArrowRight size={14} />
                    </button>
                  </Link>
                )}

                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-50">
                  <span>Secure SSL Checkout</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;