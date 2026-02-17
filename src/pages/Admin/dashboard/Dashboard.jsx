import React, { useContext, useMemo } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import { FaUser, FaCartPlus, FaShoppingBag, FaMoneyBillWave } from 'react-icons/fa';
import ProductDetail from './ProductDetail';
import OrderDetail from './OrderDetails';
import myContext from '../../../context/Mycontext';
import AdminNavbar from '../../../components/Navbar/AdminNavbar';
import UserDetail from './UserDetails';

const Dashboard = () => {
    const { mode, getAllProduct, order, user, loading, setLoading } = useContext(myContext);

    // --- 1. DATA READINESS CHECK ---
    // Agar data abhi tak load nahi hua, toh loading spinner dikhayein
    // Isse refresh ki zaroorat khatam ho jayegi
    const isDataReady = useMemo(() => {
        return getAllProduct.length >= 0 && order.length >= 0 && user.length >= 0;
    }, [getAllProduct, order, user]);

    // --- 2. LOGIC: Calculate Total Revenue ---
    const totalRevenue = useMemo(() => {
        if (!order) return 0;
        return order.reduce((acc, curr) => {
            if (curr.status === "Delivered") {
                const orderTotal = curr.cartItems.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);
                return acc + orderTotal;
            }
            return acc;
        }, 0);
    }, [order]);

    // Agar context mein 'loading' true hai, toh loader dikhayein
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen transition-colors duration-500 ${
            mode === 'dark' ? 'bg-[rgb(17,24,39)] text-white' : 'bg-gray-50 text-gray-900'
        }`}>
            <AdminNavbar />

            <div className="max-w-7xl mx-auto px-4 pt-24 pb-10">
                
                {/* --- Top Stat Cards --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {/* Yahan hum check laga rahe hain ke agar length 0 se zyada hai tabhi count dikhaye, warna "..." dikhaye */}
                    <StatCard icon={<FaCartPlus />} title="Total Products" count={getAllProduct ? getAllProduct.length : "..."} mode={mode} color="blue" />
                    <StatCard icon={<FaShoppingBag />} title="Total Orders" count={order ? order.length : "..."} mode={mode} color="green" />
                    <StatCard icon={<FaUser />} title="Total Users" count={user ? user.length : "..."} mode={mode} color="purple" />
                    <StatCard icon={<FaMoneyBillWave />} title="Delivered Revenue" count={`Rs. ${totalRevenue}`} mode={mode} color="orange" />
                </div>

                {/* --- React Tabs --- */}
                <Tabs className="w-full" focusTabOnClick={false}>
                    <TabList className="flex flex-wrap justify-center gap-4 mb-8 border-none outline-none">
                        <Tab className="cursor-pointer outline-none group">
                            <TabButton label="Products" icon={<FaCartPlus />} mode={mode} />
                        </Tab>
                        <Tab className="cursor-pointer outline-none group">
                            <TabButton label="Orders" icon={<FaShoppingBag />} mode={mode} />
                        </Tab>
                        <Tab className="cursor-pointer outline-none group">
                            <TabButton label="Users" icon={<FaUser />} mode={mode} />
                        </Tab>
                    </TabList>

                    <div className="mt-10">
                        <TabPanel>
                            <div className="animate-fade-in p-2 md:p-10 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                               <ProductDetail/>
                            </div>
                        </TabPanel>

                        <TabPanel>
                            <div className="animate-fade-in p-2 md:p-10 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                               <OrderDetail/>
                            </div>
                        </TabPanel>

                        <TabPanel>
                            <div className="animate-fade-in p-2 md:p-10 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                               <UserDetail/>
                            </div>
                        </TabPanel>
                    </div>
                </Tabs>
            </div>
        </div>
    );
};

// Internal Helper: Stat Card
const StatCard = ({ icon, title, count, mode, color }) => {
    const colorClasses = {
        blue: "bg-blue-500 shadow-blue-500/20",
        green: "bg-green-500 shadow-green-500/20",
        purple: "bg-purple-500 shadow-purple-500/20",
        orange: "bg-orange-500 shadow-orange-500/20"
    };

    return (
        <div className={`p-6 rounded-2xl shadow-sm border transition-all hover:-translate-y-1 ${
            mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
        }`}>
            <div className="flex items-center gap-4">
                <div className={`p-4 rounded-xl text-white shadow-lg ${colorClasses[color]}`}>
                    {icon}
                </div>
                <div>
                    <h3 className={`text-[10px] font-bold uppercase tracking-wider ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{title}</h3>
                    <p className="text-xl md:text-2xl font-extrabold truncate max-w-37.5">{count}</p>
                </div>
            </div>
        </div>
    );
};

// Internal Helper: Tab Button
const TabButton = ({ label, icon, mode }) => (
    <div className={`flex items-center gap-2 px-6 md:px-8 py-3 rounded-xl font-bold transition-all border-2
        ${mode === 'dark' 
            ? 'bg-gray-800 border-gray-700 text-gray-400 group-selected:text-white group-selected:border-blue-500' 
            : 'bg-white border-gray-100 text-gray-500 group-selected:text-blue-500 group-selected:border-blue-500'}`}>
        {icon} <span className="hidden sm:inline">{label}</span>
    </div>
);

export default Dashboard;