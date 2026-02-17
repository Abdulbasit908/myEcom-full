import React, { useContext, useEffect, useState } from "react";
import { FaTimes, FaSyncAlt, FaImage, FaSpinner } from "react-icons/fa";
import myContext from "../../../../context/Mycontext";
import { fireDB } from "../../../../firebase/firebaseConfig";
import { setDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";

const UpdateProduct = ({ isOpen, onClose, product }) => {
  const { mode, loading, setLoading } = useContext(myContext);
  const [uploading, setUploading] = useState(false);

  const [editProduct, setEditProduct] = useState({
    title: "",
    price: "",
    imageUrl: "",
    category: "",
    description: "",
    time: "",
    date: ""
  });

  useEffect(() => {
    if (product) {
      setEditProduct({
        title: product.title || "",
        price: product.price || "",
        imageUrl: product.imageUrl || "",
        category: product.category || "",
        description: product.description || "",
        time: product.time,
        date: product.date
      });
    }
  }, [product]);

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
        // Direct optimization parameters add kar rahe hain upload ke waqt hi
        const optimizedUrl = data.secure_url.replace("/upload/", "/upload/f_auto,q_auto/");
        setEditProduct({ ...editProduct, imageUrl: optimizedUrl });
        toast.success("Image Uploaded & Optimized! 📸");
      }
    } catch (error) {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Final security check: ensure optimization parameters exist
    const finalProduct = {
        ...editProduct,
        imageUrl: editProduct.imageUrl.includes("/upload/") && !editProduct.imageUrl.includes("f_auto")
            ? editProduct.imageUrl.replace("/upload/", "/upload/f_auto,q_auto/")
            : editProduct.imageUrl
    };

    try {
      await setDoc(doc(fireDB, "products", product.id), finalProduct);
      toast.success("Product Updated! 🔄");
      setLoading(false);
      onClose();
    } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error("Update failed!");
    }
  };

  if (!isOpen) return null;

  // UI Styles remain same as your previous code
  const inputStyle = `w-full px-4 py-3 rounded-xl border transition-all outline-none text-sm ${
    mode === "dark" ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-200 text-gray-900"
  }`;

  const labelStyle = `block text-xs font-bold uppercase tracking-widest mb-2 ${
    mode === "dark" ? "text-gray-400" : "text-gray-500"
  }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className={`w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden ${
          mode === "dark" ? "bg-gray-800 border border-gray-700" : "bg-white"
      }`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FaSyncAlt className="text-green-500" /> Update Product
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
            <FaTimes />
          </button>
        </div>

        <form className="p-6 space-y-4" onSubmit={handleUpdate}>
          <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
            <div className="relative h-20 w-20 shrink-0 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center border dark:border-gray-600">
              {editProduct.imageUrl ? (
                <img src={editProduct.imageUrl} alt="preview" className="h-full w-full object-cover" />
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
              <label className={labelStyle}>Update Product Image</label>
              <input type="file" onChange={handleImageUpload} className="text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 cursor-pointer w-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Product Title</label>
              <input type="text" value={editProduct.title} onChange={(e) => setEditProduct({ ...editProduct, title: e.target.value })} className={inputStyle} />
            </div>
            <div>
              <label className={labelStyle}>Price ($)</label>
              <input type="number" value={editProduct.price} onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })} className={inputStyle} />
            </div>
          </div>

          <div>
            <label className={labelStyle}>Category</label>
            <select className={inputStyle} value={editProduct.category} onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}>
              <option value="">Select Category</option>
              <option value="shoes">Shoes</option>
              <option value="clothing">Clothing</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>

          <div>
            <label className={labelStyle}>Description</label>
            <textarea rows="3" value={editProduct.description} onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })} className={inputStyle}></textarea>
          </div>

          <button
            type="submit"
            disabled={loading || uploading}
            className="w-full mt-2 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? "Saving Changes..." : uploading ? "Uploading Image..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
};
export default UpdateProduct;