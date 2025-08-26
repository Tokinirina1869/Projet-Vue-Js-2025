import React from "react";
import { Navigate } from "react-router-dom"; 

const ProtectedRouter = ({ children }) => {
    const Auth = localStorage.getItem("Auth");
    return Auth ? children : <Navigate to="/"/>;
}

export default ProtectedRouter;