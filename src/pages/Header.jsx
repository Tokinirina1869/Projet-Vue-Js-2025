import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa';
import { Navbar, Container, Button, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Style/style.css'

function Header({ onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("auth");
    onLogout();          // Informe le parent que l'utilisateur est déconnecté
    navigate("/");  // Redirige vers la page login (ajuste le chemin si besoin)
  };

  return (
    <div style={{position :"fixed", width :"100%"}} className='text-center'>
      <Navbar style={{ backgroundColor: "#2c3e50"}} variant="dark" expand="lg" className="py-2">
      <Container fluid>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <h3 className="text-white text-center" style={{marginLeft : "40%"}}>Application de gestion des Employés</h3>
          <Navbar.Collapse id="navbar-nav" className="justify-content-end" style={{height: "65px"}}>
            <Nav className="align-items-center">
              <Button variant="link" size={24} className="text-white text-decoration-none logout" onClick={handleLogout} >
              <FaSignOutAlt className="me-2" />
                Déconnecter
              </Button>
            </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  );
}

export default Header;
