import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import LoginForm from "../../pages/Login";
import RegisterForm from "../../pages/Register";

const Accueil = () =>  {
    const [ShowModal, setShowModal] = useState(false);
    const [Register, setRegister] = useState(false);

    return (
        <Container className=" text-center mt-5">
            <h1 className="mb-4 text-success">Bienvenue les gars</h1>
            <div className="d-flex justify-content-center">
                <Button variant="info" onClick={()=>setShowModal(true)}>Se Connecter</Button>
                <Button variant="danger" onClick={()=>setRegister(true)}>Créer Compte</Button>
            </div>

            <LoginForm show={ShowModal} onClose={()=>setShowModal(false)}/>
            <RegisterForm show={Register} onClose={()=>setRegister(false)}/>
        </Container>

    )
}

export default Accueil;