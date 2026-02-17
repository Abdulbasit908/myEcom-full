import React, { useContext, useRef, useEffect, useState } from 'react';
import Card from './../card/Card';
import { FaChevronLeft, FaChevronRight, FaArrowRight, FaFilter } from 'react-icons/fa';
import myContext from '../../context/Mycontext';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { fireDB } from '../../firebase/firebaseConfig'

const ProductSlider = () => {
    const { mode, loading, setLoading } = useContext(myContext);
    const [products, setProducts] = useState([]);
    const [filterCategory, setFilterCategory] = useState("All"); // 1. Filter State
    const sliderRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        const q = query(
            collection(fireDB, "products"),
            orderBy("time", "desc"),
            limit(12) // Thoda zyada data mangwayein taaki filter ke baad kuch bache
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            let productsArray = [];
            snapshot.forEach((doc) => {
                productsArray.push({ ...doc.data(), id: doc.id });
            });
            setProducts(productsArray);
            setLoading(false);
        }, (error) => {
            console.log(error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // 2. Filter Logic
    const filteredProducts = filterCategory === "All" 
        ? products 
        : products.filter(obj => obj.category.toLowerCase() === filterCategory.toLowerCase());

    // Unique categories nikalne ke liye (optional but good)
    const categories = ["All", ...new Set(products.map(p => p.category))];

    const slide = (direction) => {
        const slider = sliderRef.current;
        const scrollAmount = 324;
        if (direction === 'left') slider.scrollLeft -= scrollAmount;
        else slider.scrollLeft += scrollAmount;
    };

    return (
        <div className={`p-10 transition-colors duration-300 min-h-125 ${mode === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>

            {/* HEADER SECTION */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h2 className={`text-3xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                        Featured Products
                    </h2>
                    
                    {/* 3. Category Filter Buttons */}
                    <div className="flex gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                onClick={() => setFilterCategory(cat)}
                                className={`px-4 py-1 rounded-full text-xs font-bold transition-all border ${
                                    filterCategory === cat
                                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/30'
                                    : mode === 'dark' ? 'bg-gray-800 text-gray-400 border-gray-700' : 'bg-white text-gray-600 border-gray-200'
                                }`}
                            >
                                {cat.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2">
                    <button onClick={() => slide('left')} className={`p-3 rounded-full shadow transition ${mode === 'dark' ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-white text-gray-600 hover:bg-gray-200'}`}>
                        <FaChevronLeft />
                    </button>
                    <button onClick={() => slide('right')} className={`p-3 rounded-full shadow transition ${mode === 'dark' ? 'bg-indigo-500 text-white hover:bg-indigo-400' : 'bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white'}`}>
                        <FaChevronRight />
                    </button>
                </div>
            </div>

            {/* SLIDER CONTAINER */}
            <div
                ref={sliderRef}
                className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x mandatory hide-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>

                {loading ? (
                    <div className="flex gap-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className={`min-w-70 h-80 rounded-xl animate-pulse ${mode === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
                        ))}
                    </div>
                ) : (
                    <>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <Card key={product.id} item={product} />
                            ))
                        ) : (
                            <div className="min-w-full flex items-center justify-center py-20 opacity-50 italic">
                                No products found in this category.
                            </div>
                        )}

                        <div
                            onClick={() => navigate('/products')}
                            className={`min-w-70 md:min-w-75 flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition cursor-pointer snap-start
                            ${mode === 'dark' ? 'bg-gray-800 border-gray-600 hover:bg-gray-700' : 'bg-gray-200 border-gray-400 hover:bg-gray-300'}`}
                        >
                            <div className={`text-xl font-bold flex items-center gap-2 ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                                View All <FaArrowRight />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default ProductSlider;