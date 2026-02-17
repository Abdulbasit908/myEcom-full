import { Navigate } from "react-router-dom";

export const ProtectedRouteForAdmin = ({ children }) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.role === "Admin") {
        return children;
    } else {
        // Login page ke bajaye home page par bhejein agar user Admin nahi hai
        return <Navigate to='/' />; 
    }
};