import React, { useContext, useEffect, useState } from 'react';
import { FaTruck, FaArrowLeft, FaCheckCircle, FaPhoneAlt, FaMapMarkerAlt, FaUserShield } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import myContext from '../../context/Mycontext';
import Layout from '../../components/Layout/Layout';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../../redux/cartSlice'; 
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { fireDB } from '../../firebase/firebaseConfig';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { mode, setLoading } = useContext(myContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get User from LocalStorage
  const user = JSON.parse(localStorage.getItem('user'));

  // --- 1. ADMIN PROTECTION LOGIC ---
  useEffect(() => {
    if (user?.role === "Admin") {
      toast.error("Admins are restricted from placing orders.");
      navigate('/'); // Redirect to home if admin tries to access checkout
    }
  }, [user, navigate]);

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart);

  // Form States
  const [addressInfo, setAddressInfo] = useState({
    name: "",
    phoneNumber: "",
    city: "",
    address: "",
    pincode: "",
  });

  // Calculate Summary Data
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 150.00 : 0;
  const total = subtotal + shipping;

  // Function to handle Order Placement
  const buyNow = async () => {
    // 0. Final Admin Check
    if (user?.role === "Admin") {
      return toast.error("Action denied: Admins cannot place orders.");
    }

    // 1. Validation
    if (addressInfo.name === "" || addressInfo.address === "" || addressInfo.phoneNumber === "" || addressInfo.city === "") {
      return toast.error("All fields are required");
    }

    if (cartItems.length === 0) {
      return toast.error("Your cart is empty");
    }

    // 2. Prepare Order Object
    const orderInfo = {
      cartItems,
      addressInfo,
      email: user?.email || "Guest",
      userid: user?.uid || "GuestID",
      status: "Order Placed",
      paymentMethod: "Cash on Delivery",
      totalAmount: total,
      time: Timestamp.now(),
      date: new Date().toLocaleString(
        "en-US",
        {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }
      )
    };

    try {
      setLoading(true);
      // 3. Save to Firebase
      const orderRef = collection(fireDB, "orders");
      await addDoc(orderRef, orderInfo);
      
      // 4. Success Actions
      setLoading(false);
      dispatch(clearCart()); 
      localStorage.setItem('cart', JSON.stringify([])); 
      toast.success("Order Placed Successfully! 🎉");
      navigate('/order'); 
      
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error("Order failed. Please try again.");
    }
  };

  // UI Styles... (Keep your existing styles)
  const inputBase = `w-full px-4 py-3 rounded-xl border transition-all outline-none text-sm ${
    mode === 'dark' 
    ? 'bg-gray-800 border-gray-700 focus:border-blue-500 text-white' 
    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900'
  }`;

  const labelBase = `block text-xs font-bold uppercase tracking-widest mb-2 ${
    mode === 'dark' ? 'text-gray-400' : 'text-gray-500'
  }`;

  // If Admin, show nothing (useEffect will handle redirect)
  if (user?.role === "Admin") return null;

  return (
    <Layout>
      <div className={`min-h-screen py-12 transition-colors duration-500 ${
        mode === 'dark' ? 'bg-[rgb(17,24,39)]' : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          <div className="mb-10">
            <Link to="/cart" className="flex items-center gap-2 text-sm font-bold text-blue-500 hover:underline mb-4">
              <FaArrowLeft size={12} /> Return to Cart
            </Link>
            <h1 className={`text-3xl font-extrabold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Secure Checkout
            </h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* --- LEFT: Shipping Form --- */}
            <div className="flex-2 space-y-8">
              <section className={`p-6 md:p-8 rounded-2xl shadow-sm border ${
                mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
              }`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-500 text-white rounded-lg"><FaMapMarkerAlt /></div>
                  <h2 className={`text-xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Delivery Address</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className={labelBase}>Full Name</label>
                    <input 
                      type="text" 
                      value={addressInfo.name}
                      onChange={(e) => setAddressInfo({...addressInfo, name: e.target.value})}
                      placeholder="e.g. Ali Ahmed" 
                      className={inputBase} 
                    />
                  </div>
                  
                  <div>
                    <label className={labelBase}>Phone Number (Mobile)</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={addressInfo.phoneNumber}
                        onChange={(e) => setAddressInfo({...addressInfo, phoneNumber: e.target.value})}
                        placeholder="03xx xxxxxxx" 
                        className={inputBase} 
                      />
                      <FaPhoneAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                    </div>
                  </div>

                  <div>
                    <label className={labelBase}>City</label>
                    <input 
                      type="text" 
                      value={addressInfo.city}
                      onChange={(e) => setAddressInfo({...addressInfo, city: e.target.value})}
                      placeholder="e.g. Karachi" 
                      className={inputBase} 
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelBase}>Complete Home Address</label>
                    <textarea 
                      rows="3" 
                      value={addressInfo.address}
                      onChange={(e) => setAddressInfo({...addressInfo, address: e.target.value})}
                      placeholder="House No, Street Name, Area..." 
                      className={`${inputBase} resize-none`}
                    ></textarea>
                  </div>

                  <div>
                    <label className={labelBase}>Pincode / Zip (Optional)</label>
                    <input 
                      type="text" 
                      value={addressInfo.pincode}
                      onChange={(e) => setAddressInfo({...addressInfo, pincode: e.target.value})}
                      placeholder="75500" 
                      className={inputBase} 
                    />
                  </div>
                </div>
              </section>

              <section className={`p-6 md:p-8 rounded-2xl border border-green-500/30 bg-green-500/5`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500 text-white rounded-lg"><FaTruck /></div>
                  <div>
                    <h2 className={`text-lg font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Cash on Delivery (COD)</h2>
                    <p className="text-xs text-green-600 font-medium">Pay when you receive your parcel.</p>
                  </div>
                </div>
              </section>
            </div>

            {/* --- RIGHT: Order Review --- */}
            <div className="flex-1">
              <div className={`sticky top-28 p-8 rounded-3xl shadow-2xl border transition-all ${
                mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
              }`}>
                <h2 className={`text-xl font-bold mb-6 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Order Review</h2>
                
                <div className={`space-y-4 mb-6 text-sm ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span className="font-bold text-blue-500">Rs. {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Charges</span>
                    <span className="font-bold text-blue-500">Rs. {shipping.toFixed(2)}</span>
                  </div>
                  <div className={`border-t pt-4 flex justify-between text-xl font-extrabold ${mode === 'dark' ? 'border-gray-700 text-white' : 'border-gray-100 text-gray-900'}`}>
                    <span>Total Bill</span>
                    <span className="text-blue-600">Rs. {total.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={buyNow}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-blue-500/30"
                >
                  Confirm Order (COD)
                </button>

                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-green-500">
                    <FaCheckCircle /> 7 Days Replacement Warranty
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;