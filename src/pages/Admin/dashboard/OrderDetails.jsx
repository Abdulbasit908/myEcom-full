import React, { useContext, useEffect, useState } from "react";
import { FaEye, FaTrash, FaSearch, FaBoxOpen } from "react-icons/fa";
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
  const { mode } = useContext(myContext);
  const [orders, setOrders] = useState([]);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchKey, setSearchKey] = useState("");
  const [localLoading, setLocalLoading] = useState(false);

  // 1. Real-time Fetch with Safe Loading
  useEffect(() => {
    setLocalLoading(true);
    const q = query(collection(fireDB, "orders")); // indexing active hone par orderBy("time", "desc") add kar lein

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const orderArray = [];
        snapshot.forEach((doc) => {
          orderArray.push({ ...doc.data(), id: doc.id });
        });
        setOrders(orderArray);
        setLocalLoading(false);
      },
      (error) => {
        console.error("Firestore Error:", error);
        setLocalLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  // 2. Update Order Status
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await updateDoc(doc(fireDB, "orders", id), { status: newStatus });
      toast.success(`Order marked as ${newStatus}`, {
        theme: mode === "dark" ? "dark" : "light",
      });
    } catch (error) {
      toast.error("Status update failed");
    }
  };

  // 3. Delete Order
  const handleDeleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await deleteDoc(doc(fireDB, "orders", id));
        toast.success("Order deleted successfully");
      } catch (error) {
        toast.error("Delete failed");
      }
    }
  };

  // Status Colors Helper
  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800";
      case "Shipped":
        return "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800";
      case "Cancel":
        return "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
      default:
        return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800";
    }
  };

  // Search Logic
  const filteredOrders = orders.filter(
    (obj) =>
      obj.addressInfo?.name?.toLowerCase().includes(searchKey.toLowerCase()) ||
      obj.id?.toLowerCase().includes(searchKey.toLowerCase()) ||
      obj.email?.toLowerCase().includes(searchKey.toLowerCase()),
  );

  return (
    <div className="py-5">
      {/* --- Dashboard Header --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1
            className={`text-2xl font-bold ${mode === "dark" ? "text-white" : "text-gray-800"}`}
          >
            Order Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Total Orders: {orders.length}
          </p>
        </div>

        {/* --- Premium Search Bar --- */}
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by ID, Name or Email..."
            className={`w-full pl-12 pr-4 py-3 rounded-2xl outline-none border transition-all ${
              mode === "dark"
                ? "bg-gray-900 border-gray-700 text-white focus:border-blue-500"
                : "bg-white border-gray-200 focus:border-blue-500 shadow-sm"
            }`}
            onChange={(e) => setSearchKey(e.target.value)}
          />
        </div>
      </div>

      {/* --- Orders Table --- */}
      <div
        className={`overflow-x-auto rounded-3xl border ${mode === "dark" ? "border-gray-800" : "border-gray-100"} shadow-xl`}
      >
        <table className="w-full text-sm text-left border-collapse">
          <thead
            className={`${mode === "dark" ? "bg-gray-900/50 text-gray-400" : "bg-gray-50 text-gray-600"} uppercase text-[11px] font-bold tracking-wider`}
          >
            <tr>
              <th className="px-6 py-5">Order ID</th>
              <th className="px-6 py-5">Customer Details</th>
              <th className="px-6 py-5 text-center">Amount</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody
            className={`divide-y ${mode === "dark" ? "divide-gray-800" : "divide-gray-100"}`}
          >
            {localLoading ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-20 animate-pulse text-blue-500 font-medium"
                >
                  Fetching orders...
                </td>
              </tr>
            ) : filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className={`${mode === "dark" ? "hover:bg-gray-800/30" : "hover:bg-gray-50/50"} transition-colors`}
                >
                  {/* ID */}
                  <td className="px-6 py-4 font-mono text-[10px] text-blue-500 font-bold uppercase">
                    {order.id.slice(0, 12)}...
                  </td>

                  {/* Customer */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span
                        className={`font-bold ${mode === "dark" ? "text-gray-200" : "text-gray-800"}`}
                      >
                        {order.addressInfo?.name}
                      </span>
                      <span className="text-[11px] text-gray-500">
                        {order.email}
                      </span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="px-6 py-4 text-center font-extrabold text-blue-500">
                    Rs.{" "}
                    {order.cartItems
                      ?.reduce(
                        (acc, item) => acc + item.price * item.quantity,
                        0,
                      )
                      .toLocaleString()}
                  </td>

                  {/* Status Select */}
                  <td className="px-6 py-4">
                    <select
                      value={order.status || "Processing"}
                      onChange={(e) =>
                        handleUpdateStatus(order.id, e.target.value)
                      }
                      className={`px-4 py-2 rounded-xl text-[11px] font-extrabold uppercase border-2 cursor-pointer outline-none transition-all shadow-sm focus:ring-2 focus:ring-blue-500/20 ${getStatusStyle(order.status)}`}
                    >
                      <option
                        value="Processing"
                        className={
                          mode === "dark"
                            ? "bg-gray-900 text-white"
                            : "bg-white text-black"
                        }
                      >
                        Processing
                      </option>
                      <option
                        value="Shipped"
                        className={
                          mode === "dark"
                            ? "bg-gray-900 text-white"
                            : "bg-white text-black"
                        }
                      >
                        Shipped
                      </option>
                      <option
                        value="Delivered"
                        className={
                          mode === "dark"
                            ? "bg-gray-900 text-white"
                            : "bg-white text-black"
                        }
                      >
                        Delivered
                      </option>
                      <option
                        value="Cancel"
                        className={
                          mode === "dark"
                            ? "bg-gray-900 text-white"
                            : "bg-white text-black"
                        }
                      >
                        Cancel
                      </option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsViewOpen(true);
                        }}
                        className={`p-2.5 rounded-xl transition-all ${mode === "dark" ? "bg-gray-800 text-blue-400 hover:bg-blue-500/20" : "bg-blue-50 text-blue-600 hover:bg-blue-100"}`}
                        title="View Details"
                      >
                        <FaEye size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className={`p-2.5 rounded-xl transition-all ${mode === "dark" ? "bg-gray-800 text-red-400 hover:bg-red-500/20" : "bg-red-50 text-red-600 hover:bg-red-100"}`}
                        title="Delete Order"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-24">
                  <div className="flex flex-col items-center opacity-30">
                    <FaBoxOpen size={48} />
                    <p className="mt-2 font-medium">No orders found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- Modal --- */}
      {isViewOpen && (
        <OrderInfoModal
          isOpen={isViewOpen}
          onClose={() => setIsViewOpen(false)}
          order={selectedOrder}
        />
      )}
    </div>
  );
};

export default OrderDetail;
