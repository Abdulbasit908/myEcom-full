import { Navigate } from "react-router-dom";

export const PublicRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (user) {
        // If user exists, redirect to home and replace history
        return <Navigate to="/" replace />;
    }else{
    return children;
    }
};