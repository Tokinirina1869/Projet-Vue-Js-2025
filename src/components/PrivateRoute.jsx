import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    // Si pas authentifié, redirige vers login
    return <Navigate to="/" replace />;
  }

  // Sinon affiche les enfants (composant protégé)
  return children;
};

export default PrivateRoute;
