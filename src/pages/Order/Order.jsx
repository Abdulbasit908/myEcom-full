import React, { useContext, useEffect, useState } from 'react';
import myContext from '../../context/Mycontext';
import Layout from '../../components/Layout/Layout';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { fireDB } from '../../firebase/firebaseConfig';

const Order = () => {
  const { mode, loading, setLoading } = useContext(myContext);
  const [orders, setOrders] = useState([]);
  
  // Get current user from localStorage
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === "Admin";

  useEffect(() => {
    if (!user) return; // Exit if no user is logged in

    setLoading(true);
    try {
      // 1. Query orders where userid matches current user
      const q = query(
        collection(fireDB, "orders"),
        where("userid", "==", user.uid) 
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        let orderArray = [];
        snapshot.forEach((doc) => {
          orderArray.push({ ...doc.data(), id: doc.id });
        });
        setOrders(orderArray);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }, []);

  return (
    <Layout>
      <div className={`min-h-screen py-10 ${mode === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 mt-8">Your Orders</h1>

          {loading ? (
            <div className="flex justify-center py-20">
               {/* Simple Loader */}
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="space-y-8">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <div 
                    key={order.id} 
                    className={`rounded-2xl border overflow-hidden shadow-sm ${
                      mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                    }`}
                  >
                    {/* --- Order Header --- */}
                    <div className={`p-4 flex flex-wrap justify-between items-center gap-4 border-b ${
                      mode === 'dark' ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-100'
                    }`}>
                      <div className="flex gap-6 text-sm">
                        <div>
                          <p className="text-gray-500 font-medium">Order Date</p>
                          <p className="font-bold">{order.date}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 font-medium">Total Amount</p>
                          <p className="font-bold text-blue-500">Rs. {order.totalAmount}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-500 rounded-full text-sm font-bold uppercase tracking-wider">
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* --- Order Items --- */}
                    <div className="p-6">
                      {order.cartItems.map((item, index) => (
                        <div key={index} className="flex items-center gap-6 py-4 last:border-0 border-b border-gray-100 dark:border-gray-700">
                          <img 
                            src={item.imageUrl} 
                            alt={item.title} 
                            className="w-20 h-20 object-cover rounded-xl"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{item.title}</h3>
                            <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                            <p className="text-blue-500 font-bold mt-1">Rs. {item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 opacity-50 italic">
                  No orders found. Start shopping to see your history!
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Order;