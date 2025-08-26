import React, { useState } from 'react';
import { Modal, Form, Button, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';
import RegisterForm from './Register';

const LoginForm = ({ show, onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [motdepasse, setMotdepasse] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [erreur, setErreur] = useState({});

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    const err = {};

    // Validation Email
    const emailRegex = /^[a-z0-9._%+-]+@(gmail\.com|[a-z0-9.-]+\.fr)$/;
    if (!email.trim()) {
      err.email = "Email obligatoire !";
    } else if (!emailRegex.test(email)) {
      err.email = "Email invalide. Utilisez une adresse en minuscules et se terminant par @gmail.com";
    }

    // Validation Mot de passe
    if (!motdepasse) {
      err.motdepasse = "Mot de passe requis.";
    } 
    else if (motdepasse.length < 4 || motdepasse.length > 12) {
      err.motdepasse = "Le mot de passe doit contenir entre 4 et 12 caractères.";
    } 
    else if (!/^[a-z0-9]+$/.test(motdepasse)) {
      err.motdepasse = "Mot de passe incorrect";
    }
    
    
    if (Object.keys(err).length > 0) {
      setErreur(err);
      setLoading(false);
      return;
    }

    setErreur({});

    try {
      const response = await axios.post('http://localhost/vue-js/api/index.php', {
        email,
        motdepasse
      });

      const { status, message: apiMessage, user } = response.data;

      if (parseInt(status, 10) === 1) {
        onLoginSuccess(user);
        onClose();
      } else {
        setMessage({ type: 'danger', text: apiMessage });
      }

    } catch (error) {
      setMessage({
        type: 'danger',
        text: error.response?.data?.message || 'Erreur serveur ou réseau.',
      });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (field, value) =>
    `form-control ${erreur[field] ? 'is-invalid' : value ? 'is-valid' : ''}`;

  return (
    <>
      <Modal show={show} onHide={onClose} backdrop="static" centered>
        <Modal.Header closeButton>
          <Modal.Title className='text-center'>Connexion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {message && <Alert variant={message.type}>{message.text}</Alert>}
          <Form onSubmit={handleLogin}>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" className={inputStyle('email', email)} value={email} onChange={(e) => {setEmail(e.target.value); setErreur((prev) => ({ ...prev, email: '' }));}} autoFocus disabled={loading} />
              {erreur.email && <div className="text-danger text-center">{erreur.email}</div>}
            </Form.Group>
            <Form.Group className="mt-3">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control type="password" name="motdepasse" className={inputStyle('motdepasse', motdepasse)} value={motdepasse} onChange={(e) =>{ setMotdepasse(e.target.value); setErreur((prev) => ({ ...prev, motdepasse: '' }));}} disabled={loading}/>
              {erreur.motdepasse && <div className="text-danger text-center">{erreur.motdepasse}</div>}
            </Form.Group>
            <div className="d-flex justify-content-between mt-4">
              <Button variant="secondary" type="button" onClick={() => setShowRegister(true)} disabled={loading}>
                Créer un compte
              </Button>
              <Button variant="success" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    {' '}Connexion...
                  </>
                ) : (
                  'Connexion'
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Modal d’inscription */}
      <RegisterForm show={showRegister} onClose={() => setShowRegister(false)} />
    </>
  );
};

export default LoginForm;
