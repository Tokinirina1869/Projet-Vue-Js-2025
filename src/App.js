import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import AjoutEmploye from "./pages/AjoutEmploye";
import Liste from "./pages/Liste";
import Navigation from "./components/Navigation/Navigate";
import Histogramme from "./components/histo/Histogramme";
import Header from "./pages/Header";
import LoginForm from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import Accueil from "./pages/Acueil";
import Bilan from "./components/Bilan/Bilan";
import './App.css';
import { MdFacebook, MdWhatsapp } from "react-icons/md";
import { FaPhone } from "react-icons/fa";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("auth");
  
    try {
      const user = JSON.parse(token);
      if (user && user.email) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    }
  }, []);
  

  const handleLoginSuccess = (user) => {
    localStorage.setItem("auth", JSON.stringify(user));
    setIsAuthenticated(true);
    navigate("/"); // Redirige vers la page d'accueil
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    setIsAuthenticated(false);
    navigate("/"); // Retour à la page de login
  };

  if (!isAuthenticated) {
    return (
      <LoginForm show={true} onClose={() => {}} onLoginSuccess={handleLoginSuccess} />
    );
  }

  return (
    <div>
      <Header onLogout={handleLogout} />
      <div className="app-container d-flex">
        <Navigation />
        <main className="main-content flex-grow-1 p-4">
          <Routes>
            <Route path="/" element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Accueil />
              </PrivateRoute>
            } />
            <Route path="/liste" element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Liste />
              </PrivateRoute>
            } />
            <Route path="/ajout" element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <AjoutEmploye />
              </PrivateRoute>
            } />
             <Route path="/bilan" element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Bilan />
              </PrivateRoute>
            } />
            <Route path="/histogramme" element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Histogramme />
              </PrivateRoute>
            } />
          </Routes>

          <footer class="footer">
            <div class="footer-content foot">
              <p>&copy; 2025 - Application de Gestion des Employés. Tous droits réservés.</p>
              <div class="footer-links">
                <a href="#"><MdFacebook size={30}/></a> 
                <a href="#"><MdWhatsapp size={30} /></a>
                <a href="#"><FaPhone size={30} /></a>
              </div>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}

export default App;
