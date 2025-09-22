import { Routes, Route } from "react-router-dom";
import AjoutEmploye from "./pages/AjoutEmploye";
import Liste from "./pages/Liste";
import Navigation from "./components/Navigation/Navigate";
import Histogramme from "./components/histo/Histogramme";
import Header from "./pages/Header";
import Accueil from "./pages/Acueil";
import Bilan from "./components/Bilan/Bilan";
import './App.css';
import { MdFacebook, MdWhatsapp } from "react-icons/md";
import { FaPhone } from "react-icons/fa";

function App() {

  return (
    <div>
      <Header />
      <div className="app-container d-flex">
        <Navigation />
        <main className="main-content flex-grow-1 p-4">
          <Routes>
            <Route path="/" element={
                <Accueil />
            } />
            <Route path="/liste" element={
                <Liste />
            } />
            <Route path="/ajout" element={
                <AjoutEmploye />
            } />
             <Route path="/bilan" element={
                <Bilan />
            } />
            <Route path="/histogramme" element={
              <Histogramme />
            } />
          </Routes>

          <footer className="footer">
            <div className="footer-content foot">
              <p>&copy; 2025 - Application de Gestion des Employés. Tous droits réservés.</p>
              <div className="footer-links">
                <a href="https://www.facebook.com/profile.php?id=61551872407721" target="_blank" rel="noopener noreferrer"><MdFacebook size={30}/></a> 
                <a href="https://www.facebook.com/profile.php?id=61551872407721" target="_blank" rel="noopener noreferrer"><MdWhatsapp size={30} /></a>
                <a href="https://www.facebook.com/profile.php?id=61551872407721" target="_blank" rel="noopener noreferrer"><FaPhone size={30} /></a>
              </div>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}

export default App;
