import React, { useContext, useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import myContext from "../../context/Mycontext";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { fireDB } from "../../firebase/firebaseConfig";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AllProducts = () => {
  const { mode, loading, setLoading } = useContext(myContext); // loading yahan se le rahe hain
  const [allProducts, setAllProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  // Add to Cart function
  const addCart = (item) => {
    dispatch(addToCart(item));
    toast.success("Added to cart");
  };

  // LocalStorage update when cart change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // --- Fetch Data ---
  useEffect(() => {
    setLoading(true);
    const q = query(collection(fireDB, "products"), orderBy("time", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let productsArray = [];
      snapshot.forEach((doc) => {
        productsArray.push({ ...doc.data(), id: doc.id });
      });
      setAllProducts(productsArray);
      setLoading(false); // Data aate hi loading false
    });
    return () => unsubscribe();
  }, []);

  // --- Filtering Logic ---
  const filteredProducts = allProducts.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // --- Skeleton Component ---
  const ProductSkeleton = () => (
    <div className="animate-pulse flex flex-col gap-4">
      <div
        className={`h-64 rounded-3xl w-full ${mode === "dark" ? "bg-gray-700" : "bg-gray-200"}`}
      ></div>
      <div
        className={`h-6 rounded-lg w-3/4 ${mode === "dark" ? "bg-gray-700" : "bg-gray-200"}`}
      ></div>
      <div className="flex justify-between items-center">
        <div
          className={`h-8 rounded-lg w-1/4 ${mode === "dark" ? "bg-gray-700" : "bg-gray-200"}`}
        ></div>
        <div
          className={`h-10 rounded-xl w-10 ${mode === "dark" ? "bg-gray-700" : "bg-gray-200"}`}
        ></div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="py-24 px-6 max-w-7xl mx-auto min-h-screen">
        {/* --- HEADER & FILTERS --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1
              className={`text-3xl font-black tracking-tight ${mode === "dark" ? "text-white" : "text-gray-900"}`}
            >
              Explore <span className="text-blue-500">All Products</span>
            </h1>
            <p className="text-gray-500 mt-1">
              Discover the best deals for you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-12 pr-4 py-3 rounded-2xl w-full sm:w-64 outline-none border transition-all ${
                  mode === "dark"
                    ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500"
                    : "bg-white border-gray-200 focus:border-blue-500"
                }`}
              />
            </div>

            <select
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`px-4 py-3 rounded-2xl outline-none border transition-all ${
                mode === "dark"
                  ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500"
                  : "bg-white border-gray-200 focus:border-blue-500"
              }`}
            >
              <option value="all">All Categories</option>
              <option value="shoes">Shoes</option>
              <option value="clothing">Clothing</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>
        </div>

        {/* --- PRODUCT GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            /* Jab tak loading true hai, 8 skeletons dikhao */
            Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          ) : /* Jab loading khatam ho jaye */
          filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div
                key={item.id}
                className={`group relative rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border ${
                  mode === "dark"
                    ? "bg-gray-800 border-gray-700 hover:shadow-blue-900/20"
                    : "bg-white border-gray-100 hover:shadow-blue-500/10"
                }`}
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-110"
                    onClick={() => navigate(`/productinfo/${item.id}`)} // Backticks aur correctly formatted
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3
                    className={`text-lg font-bold truncate ${mode === "dark" ? "text-white" : "text-gray-900"}`}
                  >
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-black text-blue-500">
                      ${item.price}
                    </span>
                    <button
                      className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all active:scale-90 shadow-lg shadow-blue-500/30"
                      onClick={() => addCart(item)}
                    >
                      <FaShoppingCart />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            /* No products case */
            <div className="col-span-full text-center py-20">
              <h2 className="text-xl font-semibold text-gray-500">
                No products found matching your criteria.
              </h2>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AllProducts;
