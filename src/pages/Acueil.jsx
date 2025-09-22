// import React from "react";
import image1Image from '../image/image1.jpg';
import './Style/style.css';
import { useNavigate } from "react-router-dom";

const imageAccueil = {
    backgroundImage : `url(${image1Image})`,
    backgroundSize : "cover",
    backgroundPosition : "center",
    backgroundRepeat : "no-repeat",
    minHeight : "50vh",
    display : "flex",
    borderRadius : "20px",
};
function Accueil2 (){

    const navigate = useNavigate('');
    const handleRedirige = () => {
        navigate ('/liste');
    }
    return (
        <div style={{padding :"20px"}}>
            <h1 className="text-center text-white" style={{margin : '50px'}}>Gestion des employés</h1>
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <p style={imageAccueil}></p>
                    </div>
                    <div className="col-md-6">
                        <p className="text-white justified-text mt-5">
                        Nous sommes étudiants en deuxième année de Licence Professionnelle à l’École Nationale d’Informatique, située à Tanambao, Fianarantsoa.
                        Dans le cadre de notre projet, nous avons développé une petite application de gestion des employés (employeurs). Cette application intègre les fonctionnalités classiques d’un système CRUD (Créer, Lire, Mettre à jour, Supprimer), permettant de : 
                        Lister tous les employés enregistrés dans la base de données avec leurs informations,Ajouter un nouvel employé, Modifier les informations d’un employé, Supprimer un employé.
                        En complément, nous avons implémenté une répartition des salaires en trois catégories : Salaire minimal, Salaire maximal, Salaire total des employés.
                        Une fonctionnalité de recherche est également disponible pour filtrer les employés selon différents critères.
                        Enfin, pour une meilleure visualisation, la répartition des salaires est représentée sous forme de graphe circulaire (diagramme en camembert).
                            <p className="text-center">
                                <button type="button" className="btn btn-success voir" style={{marginTop : "10px"}} onClick={handleRedirige}>Voir plus...</button>
                            </p>
                        </p>
                    </div>
                </div>
            </div>
        </div>
        
    )
};

export default Accueil2;