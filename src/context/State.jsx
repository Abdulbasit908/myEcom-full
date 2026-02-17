import React, { useEffect, useState } from 'react';
import myContext from './Mycontext';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { fireDB } from '../firebase/firebaseConfig';

const State = ({ children }) => {
    // 1. Theme Mode
    const [mode, setMode] = useState(() => {
        const savedMode = localStorage.getItem("mode");
        return savedMode ? savedMode : "light";
    });

    // 2. Loading State
    const [loading, setLoading] = useState(false);

    // 3. Data States
    const [getAllProduct, setGetAllProduct] = useState([]);
    const [order, setOrder] = useState([]);
    const [user, setUser] = useState([]);

    // --- Fetch Products ---
    const getAllProductFunction = () => {
        setLoading(true);
        try {
            const q = query(collection(fireDB, "products"), orderBy("time"));
            const data = onSnapshot(q, (QuerySnapshot) => {
                let productArray = [];
                QuerySnapshot.forEach((doc) => {
                    productArray.push({ ...doc.data(), id: doc.id });
                });
                setGetAllProduct(productArray);
                setLoading(false);
            });
            return () => data;
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    // --- Fetch Orders ---
    const getAllOrderFunction = () => {
        setLoading(true);
        try {
            const q = query(collection(fireDB, "orders"), orderBy("time"));
            const data = onSnapshot(q, (QuerySnapshot) => {
                let orderArray = [];
                QuerySnapshot.forEach((doc) => {
                    orderArray.push({ ...doc.data(), id: doc.id });
                });
                setOrder(orderArray);
                setLoading(false);
            });
            return () => data;
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    // --- Fetch Users ---
    const getAllUserFunction = () => {
        setLoading(true);
        try {
            const q = query(collection(fireDB, "users"), orderBy("time"));
            const data = onSnapshot(q, (QuerySnapshot) => {
                let userArray = [];
                QuerySnapshot.forEach((doc) => {
                    userArray.push({ ...doc.data(), id: doc.id });
                });
                setUser(userArray);
                setLoading(false);
            });
            return () => data;
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        getAllProductFunction();
        getAllOrderFunction();
        getAllUserFunction();
    }, []);

    // Theme Effect
    useEffect(() => {
        document.body.style.backgroundColor = mode === "dark" ? "rgb(17, 24, 39)" : "white";
        if (mode === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [mode]);

    const toggleMode = () => {
        const newMode = mode === "light" ? "dark" : "light";
        setMode(newMode);
        localStorage.setItem("mode", newMode);
    };

    const slides = [
        { id: 1, img: "https://tse3.mm.bing.net/th/id/OIP.T544Qdf-lY8u-zm_69RyDwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", title: "Latest Fashion", desc: "Discover trendy outfits!" },
        { id: 2, img: "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?cs=srgb&dl=pexels-pixabay-267301.jpg&fm=jpg", title: "Smart Electronics", desc: "Upgrade your lifestyle!" },
        { id: 3, img: "https://www.india.com/wp-content/uploads/2017/08/footwear.jpg", title: "Stylish Footwear", desc: "Step into comfort!" }
    ];

    return (
        <myContext.Provider value={{ 
            mode, toggleMode, slides, loading, setLoading, 
            getAllProduct, order, user 
        }}>
            {children}
        </myContext.Provider>
    );
};

export default State;