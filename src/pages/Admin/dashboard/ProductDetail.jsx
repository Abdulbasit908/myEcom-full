import React, { useContext, useState, useEffect } from "react";
import { FaEdit, FaTrash, FaSearch, FaFilter } from "react-icons/fa";
import myContext from "../../../context/Mycontext";
import AddProduct from "./ProductManagmentFeatures/Addproduct";
import UpdateProduct from "./ProductManagmentFeatures/UpdateProduct";
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { fireDB } from '../../../firebase/firebaseConfig';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { mode, setLoading } = useContext(myContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Real-time products state
  const [allProducts, setAllProducts] = useState([]);

  // --- Search & Filter States ---
  const [searchKey, setSearchKey] = useState("");
  const [filterType, setFilterType] = useState("");

  // --- 1. Fetch Products Function (Real-time) ---
  const getProductData = () => {
    setLoading(true);
    try {
      const q = query(
        collection(fireDB, "products"),
        orderBy("time", "desc")
      );
      const unsubscribe = onSnapshot(q, (QuerySnapshot) => {
        let productsArray = [];
        QuerySnapshot.forEach((doc) => {
          productsArray.push({ ...doc.data(), id: doc.id });
        });
        setAllProducts(productsArray);
        setLoading(false);
      });
      return unsubscribe;
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = getProductData();
    return () => unsubscribe && unsubscribe();
  }, []);

  // --- 2. Filtering Logic ---
  const filteredProducts = allProducts.filter((obj) => 
    obj.title.toLowerCase().includes(searchKey.toLowerCase()) &&
    obj.category.toLowerCase().includes(filterType.toLowerCase())
  );

  // --- 3. Delete Product Function ---
  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setLoading(true);
      try {
        await deleteDoc(doc(fireDB, "products", id));
        toast.success('Product Deleted successfully');
      } catch (error) {
        console.log(error);
        toast.error("Delete failed");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsEditOpen(true);
  };

  return (
    <div className="mt-5">
      {/* --- Header Section with Search & Filter --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
           <h2 className="text-xl font-bold">Manage Products ({filteredProducts.length})</h2>
           <p className="text-xs text-gray-500">Showing filtered results from total {allProducts.length}</p>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 md:w-64">
            <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all text-sm ${
                mode === 'dark' ? 'bg-gray-900 border-gray-700 focus:border-blue-500' : 'bg-white border-gray-200 focus:border-blue-500'
              }`}
            />
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`pl-4 pr-10 py-2.5 rounded-xl border outline-none appearance-none cursor-pointer transition-all text-sm ${
                mode === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
              }`}
            >
              <option value="">All Categories</option>
              <option value="clothing">Clothing</option>
              <option value="electronics">Electronics</option>
              <option value="footwear">Footwear</option>
              {/* Aap mazeed categories yahan add kar sakte hain */}
            </select>
            <FaFilter className="absolute right-3 top-4 text-[10px] text-gray-400 pointer-events-none" />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all text-sm"
          >
            Add Product
          </button>
        </div>
      </div>

      {/* --- Table Section --- */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
        <table className={`w-full text-sm text-left ${mode === "dark" ? "text-gray-400" : "text-gray-600"}`}>
          <thead className={`text-xs uppercase tracking-widest font-bold ${mode === "dark" ? "bg-gray-900 text-gray-300" : "bg-gray-100 text-gray-700"}`}>
            <tr>
              <th className="px-6 py-4 text-center">S.No.</th>
              <th className="px-6 py-4">Image</th>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item, index) => (
                <tr key={item.id} className={`${mode === "dark" ? "hover:bg-gray-800/50" : "hover:bg-gray-50"} transition-colors`}>
                  <td className="px-6 py-4 font-bold text-center">{index + 1}.</td>
                  <td className="px-6 py-4">
                    <img className="w-12 h-12 rounded-lg object-cover shadow-sm" src={item.imageUrl} alt="product" />
                  </td>
                  <td className={`px-6 py-4 font-semibold ${mode === "dark" ? "text-white" : "text-gray-900"}`}>
                    {item.title}
                  </td>
                  <td className="px-6 py-4 font-bold text-blue-500">Rs. {item.price}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                        {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[10px]">{item.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button onClick={() => handleEdit(item)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition">
                        <FaEdit size={16} />
                      </button>
                      <button onClick={() => deleteProduct(item.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition">
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-20 opacity-50 italic">
                  No products found matching your search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AddProduct isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <UpdateProduct isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} product={selectedProduct} />
    </div>
  );
};

export default ProductDetail;