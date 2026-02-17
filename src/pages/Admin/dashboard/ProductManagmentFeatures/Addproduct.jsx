import React, { useContext, useState } from 'react';
import { FaTimes, FaCloudUploadAlt, FaImage, FaSpinner } from 'react-icons/fa';
import myContext from '../../../../context/Mycontext';
import { fireDB } from '../../../../firebase/firebaseConfig';
import { toast } from 'react-toastify';
import { addDoc, collection, Timestamp } from 'firebase/firestore';

const AddProduct = ({ isOpen, onClose }) => {
    const { mode, loading, setLoading } = useContext(myContext);
    const [uploading, setUploading] = useState(false);

    const [product, setProduct] = useState({
        title: "",
        price: "",
        imageUrl: "",
        category: "",
        description: "",
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-PK", { month: "short", day: "2-digit", year: "numeric" })
    });

    // --- CLOUDINARY UPLOAD LOGIC WITH OPTIMIZATION ---
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "my_ecom"); 
        formData.append("cloud_name", "dwjm1cfzz"); 

        setUploading(true);
        try {
            const res = await fetch(
                `https://api.cloudinary.com/v1_1/dwjm1cfzz/image/upload`,
                { method: "POST", body: formData }
            );
            const data = await res.json();
            if (data.secure_url) {
                // Optimization parameters (f_auto, q_auto) URL mein add kar rahe hain
                const optimizedUrl = data.secure_url.replace("/upload/", "/upload/f_auto,q_auto/");
                setProduct({ ...product, imageUrl: optimizedUrl });
                toast.success("Image Uploaded & Optimized! 📸");
            }
        } catch (error) {
            toast.error("Image upload failed");
        } finally {
            setUploading(false);
        }
    };

    const addProductHandle = async (e) => {
        e.preventDefault();
        if (!product.title || !product.price || !product.imageUrl || !product.category || !product.description) {
            return toast.error("All fields are required");
        }

        setLoading(true);
        try {
            await addDoc(collection(fireDB, "products"), product);
            toast.success("Product Added Successfully! ✨");
            
            // Form Reset
            setProduct({
                title: "", price: "", imageUrl: "", category: "", description: "",
                time: Timestamp.now(),
                date: new Date().toLocaleString("en-PK", { month: "short", day: "2-digit", year: "numeric" })
            });
            onClose();
        } catch (error) {
            toast.error("Failed to add product");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const inputStyle = `w-full px-4 py-3 rounded-xl border transition-all outline-none text-sm ${
        mode === 'dark' ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-blue-500'
    }`;

    const labelStyle = `block text-xs font-bold uppercase tracking-widest mb-2 ${
        mode === 'dark' ? 'text-gray-400' : 'text-gray-500'
    }`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className={`w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden ${
                mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white'
            }`}>
                
                <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-blue-500">
                        <FaCloudUploadAlt /> Add New Product
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition">
                        <FaTimes />
                    </button>
                </div>

                <form className="p-6 space-y-4" onSubmit={addProductHandle}>
                    {/* Image Section */}
                    <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                        <div className="relative h-20 w-20 shrink-0 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center border dark:border-gray-600">
                            {product.imageUrl ? (
                                <img src={product.imageUrl} alt="preview" className="h-full w-full object-cover" />
                            ) : (
                                <FaImage className="text-gray-400 text-2xl" />
                            )}
                            {uploading && (
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <FaSpinner className="animate-spin text-white" />
                                </div>
                            )}
                        </div>
                        <div className="flex-1">
                            <label className={labelStyle}>Product Image</label>
                            <input 
                                type="file" 
                                onChange={handleImageUpload}
                                className="text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer w-full"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className={labelStyle}>Product Title</label>
                            <input type="text" value={product.title} onChange={(e) => setProduct({ ...product, title: e.target.value })} placeholder="e.g. Nike Air Max" className={inputStyle} />
                        </div>
                        <div>
                            <label className={labelStyle}>Price ($)</label>
                            <input type="number" value={product.price} onChange={(e) => setProduct({ ...product, price: e.target.value })} placeholder="120" className={inputStyle} />
                        </div>
                    </div>

                    <div>
                        <label className={labelStyle}>Category</label>
                        <select value={product.category} onChange={(e) => setProduct({ ...product, category: e.target.value })} className={inputStyle}>
                            <option value="">Select Category</option>
                            <option value="shoes">Shoes</option>
                            <option value="clothing">Clothing</option>
                            <option value="electronics">Electronics</option>
                        </select>
                    </div>

                    <div>
                        <label className={labelStyle}>Description</label>
                        <textarea rows="3" value={product.description} onChange={(e) => setProduct({ ...product, description: e.target.value })} placeholder="Describe the product..." className={inputStyle}></textarea>
                    </div>

                    <button 
                        disabled={loading || uploading}
                        type="submit" 
                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? "Saving to Database..." : uploading ? "Uploading Image..." : "Add Product"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddProduct;