import React, { useState } from 'react';
import { Modal, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const RegisterForm = ({ show, onClose }) => {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motdepasse, setMotdepasse] = useState('');
  const [message, setMessage] = useState(null);
  const [erreur, setErreur] = useState({});

  const handleRegister = async (e) => {
    e.preventDefault();

    const err = {};

    // Validation Nom
    if (!nom.trim()) {
      err.nom = "Saisir le nom ...";
    }

    // Validation Email
    const emailRegex = /^[a-z0-9._%+-]+@(gmail\.com|[a-z0-9.-]+\.fr)$/;
    if (!email.trim()) {
      err.email = "Email obligatoire !";
    } else if (!emailRegex.test(email)) {
      err.email = "Email invalide. Doit être en minuscules et se terminer par @gmail.com ou .fr";
    }

    // Validation Mot de passe
    if (!motdepasse) {
      err.motdepasse = "Mot de passe requis.";
    } else if (motdepasse.length < 4 || motdepasse.length > 12) {
      err.motdepasse = "Le mot de passe doit contenir entre 4 et 12 caractères.";
    }

    if (Object.keys(err).length > 0) {
      setErreur(err);
      return;
    }

    setErreur({});

    try {
      const res = await axios.post(
        'http://localhost/vue-js/api/index.php',
        { nom, email, motdepasse },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (res.data.status === 1) {
        setMessage({ type: 'success', text: res.data.message });
        setNom('');
        setEmail('');
        setMotdepasse('');
        setTimeout(() => {
          setMessage(null);
          onClose();
        }, 1000);
      } else {
        setMessage({ type: 'danger', text: res.data.message });
      }
    } catch (error) {
      if (error.response) {
        setMessage({
          type: 'danger',
          text: error.response.data.message || 'Erreur du serveur.',
        });
      } else {
        setMessage({ type: 'danger', text: 'Impossible de contacter le serveur.' });
      }
    }
  };

  // Gestion dynamique des styles pour les inputs
  const inputStyle = (field, value) =>  `form-control ${erreur[field] ? 'is-invalid' : value ? 'is-valid' : ''}`;

  return (
    <Modal show={show} onHide={onClose} backdrop="static" centered>
      <Modal.Header closeButton>
        <Modal.Title>Créer un compte</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {message && <Alert variant={message.type}>{message.text}</Alert>}
        <Form onSubmit={handleRegister}>
          <Form.Group>
            <Form.Label>Nom</Form.Label>
            <Form.Control type="text" className={inputStyle('nom', nom)} value={nom} onChange={(e) => {setNom(e.target.value); setErreur((prev) => ({ ...prev, nom: '' }));}} />
            {erreur.nom && <div className="text-danger text-center">{erreur.nom}</div>}
          </Form.Group>

          <Form.Group className="mt-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" className={inputStyle('email', email)} value={email} onChange={(e) =>{ setEmail(e.target.value); setErreur((prev) => ({ ...prev, email: '' }));}}/>
            {erreur.email && <div className="text-danger text-center">{erreur.email}</div>}
          </Form.Group>

          <Form.Group className="mt-3">
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control type="password" className={inputStyle('motdepasse', motdepasse)} value={motdepasse} onChange={(e) => {setMotdepasse(e.target.value); setErreur((prev) => ({ ...prev, motdepasse: '' }));}}/>
            {erreur.motdepasse && <div className="text-danger text-center">{erreur.motdepasse}</div>}
          </Form.Group>

          <div className="mt-4 text-end">
            <Button variant="success" type="submit">
              S'inscrire
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default RegisterForm;
