import React, { useState } from "react";
import axios from "axios";
import { FaPlus, FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom"; 
import secretariatImage from '../image/reuniomn.jpg';


const image = {
    backgroundImage : `url(${secretariatImage})`,
    backgroundSize : "cover",
    backgroundPosition : "center",
    backgroundRepeat : "no-repeat",
    minHeight: "50vh",
    borderRadius : "10px",
};

function AjoutEmploye() {
    const [formData, setFormData] = useState({nom: "", jour: "", taux: ""});
    const [erreur, setErreur] = useState({});
    const Navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if(value.trim() !==""){
            setErreur((prev)=>({...prev, [name]: ""}));
        }
    };
    const resetForm = () => { setFormData({nom: "",jour: "",taux: "" }); };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const {nom, jour, taux} = formData;
        const err = {};

        if(!nom.trim()) err.nom = "Saisir le nom ...";
        else if(!jour.trim() || parseInt(jour) < 1) err.jour = "Entrer le nombre de jour du travail !!!";
        else if(!taux || !/^\d{4,}$/.test(taux)){
            err.taux = "Le taux doit etre positif et contenir au moins 4 chiffres !!!";
        } 

        if(Object.keys(err).length > 0){
            setErreur(err);
            return;
        }
        setErreur({});
        // const payload = {
        //     nom,
        //     jour: parseInt(jour),
        //     taux: parseFloat(taux),
        // };

        try {
            const response = await axios.post("http://localhost/vue-js/api/index.php",formData);
            if (response.status === 200) {
                Swal.fire({
                    text: "Nouveau employeur ajouté avec succès.",
                    icon: "success",
                    timer: 2000,
                    showConfirmButton: false,
                    position: "bottom",
                    backgroundPosition: "center",
                    background : "whitesmoke",
                    margin : "50vh",
                    toast: true
                });
                Navigate('/liste');
                resetForm();
            } 
            else {
                throw new Error("Réponse inattendue du serveur.");
            }
        }
        catch (error) {
            console.error("Erreur lors de l'ajout :", error);
        }
    };

    const vide = (champs) => formData[champs].trim() === "";
    const input = (field) => `form-control ${erreur[field] ? "is-invalid" : formData[field] ? "is-valid" : ""}`;
    return (
        <>
        <style>
            { `
                .form-floating input:focus:not(:placeholder-shown),
                .form-floating input:focus {
                    padding-top : 1.625rem,
                    padding-bottom : 0.625rem,
                }

                .form-floating input:focus + label {
                    opacity: 1,
                    transform: scale(.85) translateY(-0.5rem) translateX(0.15rem);
                }
                .input{
                    border-radius : 25px;
                    height : 10px;
                }
            `}
        </style>
        
        <div className="row bg-info" style={{height: "65vh",width :"80%",margin: "14vh", boxSizing : "border-box", boxShadow: "5px 5px 25px 10px white", borderRadius : "20px"}}>
            <h2 className="text-center text-white mb-4" style={{display : "block", borderBottom :"2px solid white", margin : "5px"}}>Ajouter un nouvel employé</h2>
            <div className="col-lg-6">
                <form onSubmit={handleSubmit} >
                    <div className="form-floating mb-3 well-lg">
                        <input type="text" name="nom" placeholder=" " autoComplete="off" className={input('nom')} onChange={handleChange} value={formData.nom}  />
                        {erreur.nom && <div className="text-danger text-center">{erreur.nom}</div>}
                        <label className="form-label text-dark">Nom {vide('nom') && <span style={{fontSize: "20px", color : "red"}}>*</span>} :</label>
                    </div>
                    <div className="form-floating mb-3 well-lg">
                        <input type="number" name="jour" placeholder=" " className={input('jour')} value={formData.jour} onChange={handleChange} />
                        {erreur.jour && <div className="text-danger text-center">{erreur.jour}</div> }
                        <label className="form-label text-dark">Nombre de jours {vide('jour') && <span style={{color : "red", fontSize: "20px"}}>*</span>}:</label>
                    </div>
                    <div className="form-floating mb-3 well-lg">
                        <input type="number" name="taux" placeholder=" " className={input('taux')} value={formData.taux} onChange={handleChange} />
                        {erreur.taux && <div className="text-danger text-center">{erreur.taux}</div> }
                        <label className="form-label text-dark">Taux journalier {vide('taux') && <span style={{color: "red", fontSize : "20px"}}>*</span>}: </label>
                    </div>
                    <div className="text-center px-4 me-2" style={{marginTop: "6vh"}}>
                        <button type="submit" className="btn btn-success px-4" style={{marginRight : "40px"}}><FaPlus size={24} style={{color: 'whitesmoke', cursor: 'pointer'}}/>Ajouter</button>
                        <button type="button" className="btn btn-primary px-4" onClick={resetForm}><FaTimes size={24} style={{color: 'whitesmoke', cursor: 'pointer'}}/>Annuler</button>
                    </div>
                </form>
            </div>
            <div className="col-lg-6">
                <div style={image}>
                </div>
            </div>
        </div>
        </>
    );
}

export default AjoutEmploye;
