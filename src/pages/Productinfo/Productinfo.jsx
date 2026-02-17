import React, { useContext, useEffect, useState } from 'react';
import { FaShoppingCart, FaStar, FaTruck, FaShieldAlt, FaPlus, FaMinus } from 'react-icons/fa';
import myContext from '../../context/Mycontext';
import Layout from '../../components/Layout/Layout';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { fireDB } from '../../firebase/firebaseConfig';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from '../../redux/cartSlice';
import { toast } from 'react-toastify';
import { log } from 'firebase/firestore/pipelines';

const Productinfo = () => {
    const { mode, setLoading } = useContext(myContext);
    const [product, setProduct] = useState(null);
    const [localQuantity, setLocalQuantity] = useState(1);
    
    const { id } = useParams(); 
    const dispatch = useDispatch();
    
    // Get cart items to check if product is already added
    const cartItems = useSelector((state) => state.cart);
    const productInCart = cartItems.find((item) => item.id === id);

    const getProductData = async () => {
        setLoading(true);
        try {
            const productTemp = await getDoc(doc(fireDB, "products", id));
            if (productTemp.exists()) {
                setProduct({ ...productTemp.data(), id: productTemp.id });
            }
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    useEffect(() => {
        getProductData();
    }, [id]);

    // --- Sync Local Storage whenever Cart Changes ---
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // --- Smart Increment ---
    const handleIncrement = () => {
        if (productInCart) {
            // Use Redux Reducer if already in cart
            dispatch(incrementQuantity(product.id));
        } else {
            // Use Local State if not in cart yet
            setLocalQuantity(prev => prev + 1);
        }
    };

    // --- Smart Decrement ---
    const handleDecrement = () => {
        if (productInCart) {
            // Use Redux Reducer if already in cart
            dispatch(decrementQuantity(product.id));
        } else {
            // Use Local State if not in cart yet
            if (localQuantity > 1) setLocalQuantity(prev => prev - 1);
        }
    };

    const addCart = () => {
        const productToAdd = {
            ...product,
            time: product.time?.toString(), 
            quantity: localQuantity 
        };
        dispatch(addToCart(productToAdd));
        toast.success("Added to cart ");
        toast.info("You can adjust quantity in Cart too");
    }

    if (!product) return null; 

    // Determine which quantity to show in UI
    const displayQuantity = productInCart ? productInCart.quantity : localQuantity;

    return (
        <Layout>
            <div className={`min-h-screen transition-colors duration-500 ${
                mode === 'dark' ? 'bg-[rgb(17,24,39)] text-white' : 'bg-white text-gray-900'
            }`}>
                <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                        {/* Image Section */}
                        <div className="space-y-4">
                            <div className={`aspect-square rounded-3xl overflow-hidden shadow-2xl ${
                                mode === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
                            }`}>
                                <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="flex flex-col space-y-6">
                            <div>
                                <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">Category: {product.category}</span>
                                <h1 className="text-4xl md:text-5xl font-extrabold mt-2 tracking-tight">{product.title}</h1>
                            </div>

                            <p className={`text-3xl font-bold ${mode === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                                Rs. {product.price}
                            </p>

                            <p className={`text-lg leading-relaxed max-w-xl ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                                {product.description}
                            </p>

                            {/* --- REDUX SYNCED QUANTITY SELECTOR --- */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <div className={`flex items-center justify-between rounded-xl px-2 border w-32 ${
                                    mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
                                }`}>
                                    <button onClick={handleDecrement} className="p-3 text-xl hover:text-red-500">
                                        <FaMinus size={12} />
                                    </button>
                                    
                                    <span className="text-lg font-bold">{displayQuantity}</span>
                                    
                                    <button onClick={handleIncrement} className="p-3 text-xl hover:text-green-500">
                                        <FaPlus size={12} />
                                    </button>
                                </div>

                                {/* Show "Add to Cart" only if NOT in cart, else show "Already in Cart" or similar */}
                                {!productInCart ? (
                                    <button 
                                        onClick={addCart}
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95"
                                    >
                                        <FaShoppingCart /> Add to Cart
                                    </button>
                                ) : (
                                    <button 
                                        disabled
                                        className="flex-1 bg-green-600/20 text-green-500 border border-green-500/50 font-bold py-4 rounded-xl flex items-center justify-center gap-3 cursor-not-allowed"
                                    >
                                        <FaShoppingCart /> Item in Cart
                                    </button>
                                )}
                            </div>

                            {/* Trust Badges */}
                            <div className={`grid grid-cols-2 gap-4 mt-8 p-6 rounded-2xl border-2 border-dashed ${
                                mode === 'dark' ? 'border-gray-800 bg-gray-900/50' : 'border-gray-100 bg-gray-50'
                            }`}>
                                <div className="flex items-center gap-3">
                                    <FaTruck className="text-blue-500" />
                                    <span className="text-xs font-bold uppercase tracking-tighter">Fast Delivery</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <FaShieldAlt className="text-blue-500" />
                                    <span className="text-xs font-bold uppercase tracking-tighter">Verified Product</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Productinfo;