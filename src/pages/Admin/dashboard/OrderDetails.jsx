import React, { useContext, useEffect, useState } from "react";
import { FaEye, FaTrash, FaSearch } from "react-icons/fa";
import OrderInfoModal from "./OrderManagementFeatures/OrderInfoModal";
import myContext from "../../../context/Mycontext";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  orderBy,
} from "firebase/firestore";
import { fireDB } from "../../../firebase/firebaseConfig";
import { toast } from "react-toastify";

const OrderDetail = () => {
  const { mode, setLoading } = useContext(myContext);

  // --- STATE MANAGEMENT ---
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [searchKey, setSearchKey] = useState(""); // Search state

  // 1. FETCH ALL ORDERS (Real-time Listener)
  const getAllOrders = () => {
    setLoading(true);
    try {
      // Added orderBy to show latest orders first
      const q = query(collection(fireDB, "orders"), orderBy("time", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        let orderArray = [];
        snapshot.forEach((doc) => {
          orderArray.push({ ...doc.data(), id: doc.id });
        });
        setOrders(orderArray);
        setLoading(false);
      });
      return unsubscribe;
    } catch (error) {
      console.error("Fetch Error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = getAllOrders();
    return () => unsubscribe && unsubscribe();
  }, []);

  // --- SEARCH LOGIC ---
  const filteredOrders = orders.filter((obj) => {
    const name = obj.addressInfo?.name?.toLowerCase() || "";
    const email = obj.email?.toLowerCase() || "";
    const id = obj.id?.toLowerCase() || "";
    const key = searchKey.toLowerCase();
    
    return name.includes(key) || email.includes(key) || id.includes(key);
  });

  // 2. STATUS UPDATE LOGIC
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const orderRef = doc(fireDB, "orders", orderId);
      await updateDoc(orderRef, { status: newStatus });
      toast.success(`Order status updated to ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  // 3. DELETE ORDER LOGIC
  const handleDeleteOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      setLoading(true);
      try {
        await deleteDoc(doc(fireDB, "orders", orderId));
        toast.success("Order deleted successfully");
      } catch (error) {
        toast.error("Could not delete order");
      } finally {
        setLoading(false);
      }
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered": return "bg-green-500/10 text-green-600 border-green-500/20";
      case "Processing": return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "Shipped": return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "Cancel": return "bg-red-500/10 text-red-600 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  return (
    <div className="mt-5">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold">Order Management</h2>
          <p className="text-xs text-gray-500">Total: {orders.length} | Filtered: {filteredOrders.length}</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email or ID..."
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all text-sm ${
              mode === 'dark' ? 'bg-gray-900 border-gray-700 focus:border-blue-500' : 'bg-white border-gray-200 focus:border-blue-500'
            }`}
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
        <table className={`w-full text-sm text-left ${mode === "dark" ? "text-gray-400" : "text-gray-600"}`}>
          <thead className={`text-xs uppercase font-bold ${mode === "dark" ? "bg-gray-900 text-gray-300" : "bg-gray-100 text-gray-700"}`}>
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer Info</th>
              <th className="px-6 py-4 text-center">Total Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id} className={`${mode === "dark" ? "hover:bg-gray-800/50" : "hover:bg-gray-50"} transition-colors`}>
                  <td className="px-6 py-4 font-mono font-bold text-blue-500 text-[10px]">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className={`font-bold ${mode === "dark" ? "text-white" : "text-gray-900"}`}>{order.addressInfo?.name || "N/A"}</span>
                      <span className="text-xs opacity-60">{order.email || "No Email"}</span>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-center font-extrabold ${mode === "dark" ? "text-white" : "text-gray-900"}`}>
                    Rs. {order.cartItems?.reduce((total, item) => total + item.price * item.quantity, 0) || 0}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status || "Processing"}
                      onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                      className={`px-3 py-2 rounded-xl text-[10px] font-bold uppercase border-2 cursor-pointer outline-none transition-all ${mode === "dark" ? "bg-gray-900" : "bg-white"} ${getStatusStyle(order.status)}`}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancel">Cancel</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-start gap-3">
                      <button
                        onClick={() => { setSelectedOrder(order); setIsViewOpen(true); }}
                        className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition"
                      >
                        <FaEye size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10 opacity-50 italic">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <OrderInfoModal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} order={selectedOrder} />
    </div>
  );
};

export default OrderDetail;