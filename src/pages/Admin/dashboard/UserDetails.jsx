import React, { useContext, useState } from 'react';
import { FaTrash, FaUserCircle, FaSearch } from 'react-icons/fa';
import myContext from '../../../context/Mycontext';
import { deleteDoc, doc } from 'firebase/firestore';
import { fireDB } from '../../../firebase/firebaseConfig';
import { toast } from 'react-toastify';

const UserDetail = () => {
    const { mode, user, setLoading } = useContext(myContext);
    
    // --- Search State ---
    const [searchKey, setSearchKey] = useState("");

    // --- Filter Logic ---
    const filteredUsers = user.filter((obj) => {
        const name = obj.name?.toLowerCase() || "";
        const email = obj.email?.toLowerCase() || "";
        return name.includes(searchKey.toLowerCase()) || email.includes(searchKey.toLowerCase());
    });

    // --- Delete User Function ---
    const deleteUser = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            setLoading(true);
            try {
                await deleteDoc(doc(fireDB, "users", id));
                toast.success("User deleted successfully");
            } catch (error) {
                toast.error("Failed to delete user");
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="mt-5 text-left">
            {/* Header with Search Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <h2 className="text-xl font-bold">User Management</h2>
                    <p className="text-xs text-gray-500">Total: {user.length} | Filtered: {filteredUsers.length}</p>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-80">
                    <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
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
                <table className={`w-full text-sm text-left ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    <thead className={`text-xs uppercase tracking-widest font-bold ${
                        mode === 'dark' ? 'bg-gray-900 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}>
                        <tr>
                            <th className="px-6 py-4">S.No</th>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Joined Date</th>
                            <th className="px-6 py-4 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((item, index) => (
                                <tr key={item.id} className={`${mode === 'dark' ? 'hover:bg-gray-800/50' : 'hover:bg-gray-50'} transition-colors`}>
                                    <td className="px-6 py-4 font-bold">{index + 1}.</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <FaUserCircle size={32} className="text-gray-400" />
                                            <span className={`font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{item.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{item.email}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                            item.role === 'Admin' 
                                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' 
                                            : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                                        }`}>
                                            {item.role || 'User'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs">{item.date}</td>
                                    <td className="px-6 py-4 text-center">
                                      {
                                        item.role === 'Admin'?null:
                                        <button 
                                            onClick={() => deleteUser(item.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition" 
                                        >
                                            <FaTrash size={16} />
                                        </button>
                                      }
                                        
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center py-10 opacity-50 italic">No users found matching your search.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserDetail;