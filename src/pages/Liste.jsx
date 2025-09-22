import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEdit, FaTrash, FaSave,FaTimes } from "react-icons/fa";
import { renderToStaticMarkup } from "react-dom/server";
import './Style/style.css';

function Liste() {
    const [employes, setEmployes] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const saveIcon = renderToStaticMarkup(<FaSave/>)
    const saveIcon1 = renderToStaticMarkup(<FaTimes/>)
    

    useEffect(() => {
        fetchEmployes();
    }, []);

    const fetchEmployes = async () => {
        try {
            const response = await axios.get("http://localhost/vue-js/api/index.php");

            let data = response.data;

            // Si data est une chaîne (parce qu'il y a du texte en plus du JSON)
            if (typeof data === "string") {
            // Cherche le premier [ et le dernier ]
            const jsonPart = data.substring(data.indexOf("["), data.lastIndexOf("]") + 1);
            data = JSON.parse(jsonPart);
            }

            setEmployes(data);
        } catch (error) {
            console.error("Erreur Axios :", error);
            setEmployes([]);
        }
    };


    const employesFiltres = employes.filter((emp) =>
        Object.values(emp).some((val) =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const handleModifierClick = (employe) => {
        Swal.fire({
            title: `<h3 class="title">Modification d'un employé</h3>`,
            html: `
                <div class="form">
                    <div class="form-floating mb-3">
                        <input id="swal-nom" class="form-control swal2-input text-center text-dark" placeholder="" value="${employe.nom || ''}">
                        <div id="err-nom" class="text-danger text-center" "></div>
                        <label text-primary>Nom: </label>
                    </div>

                    <div class="form-floating mb-3">
                        <input id="swal-jour" type="number" min="1" class="form-control text-dark text-center swal2-input" placeholder="" value="${employe.jour || ''}">
                        <div id="err-jour" class="text-danger text-center" "></div>
                        <label text-primary>Jour: </label>
                    </div>

                    <div class="form-floating mb-3">
                        <input id="swal-taux" type="number" step="0.01" min="1000"  class="form-control text-dark text-center swal2-input" placeholder="" value="${employe.taux || ''}">
                        <div id="err-taux" class="text-danger text-center" "></div> 
                        <label text-primary>Taux: </label>
                    </div>
                </div>
            `,
            icon: 'info',
            customClass : {
                popup : "swal-form",
                confirmButton : "btn-success",
                cancelButton : "btn-primary"
            },
            showCancelButton: true,
            confirmButtonText: `${saveIcon}Enregistrer`,
            cancelButtonText: `${saveIcon1}Annuler`,
            didOpen : () => {
                const nomInput = document.getElementById("swal-nom");
                const jourInput = document.getElementById("swal-jour");
                const tauxInput = document.getElementById("swal-taux");
                
                nomInput.addEventListener('input', () =>{
                    if(nomInput.value.trim() !== ''){
                        document.getElementById('err-nom').textContent = '';
                        document.getElementById('swal-nom').style.border = 'none';
                    }
                });
                jourInput.addEventListener('input', () => {
                    if(jourInput.value.trim() !== ''){
                        document.getElementById('err-jour').textContent = '';
                        document.getElementById('swal-jour').style.border = 'none';
                    }
                })
                tauxInput.addEventListener('input', () => {
                    if(tauxInput.value.trim() !== ''){
                        document.getElementById('err-taux').textContent = '';
                        document.getElementById('swal-taux').style.border = 'none';
                    }
                })
            },
            preConfirm: () => {
                const nom = document.getElementById('swal-nom').value.trim();
                const jour = parseInt(document.getElementById('swal-jour').value);
                const taux = parseFloat(document.getElementById('swal-taux').value);

                document.getElementById('err-nom').textContent = '';
                document.getElementById('err-jour').textContent = '';
                document.getElementById('err-taux').textContent = '';
                if (!nom) {
                    document.getElementById('err-nom').textContent = "Saisir le nom d'employe !!!";
                    document.getElementById('swal-nom').style.border = "2px solid red";
                    return false;
                }
                else if(!jour || parseInt(jour) < 1){
                    document.getElementById('err-jour').textContent = "Le jour de travail doit etre positif !!!";
                    document.getElementById('swal-jour').style.border = "2px solid red";
                    return false;
                }
                else if(!/^\d{4,}$/.test(taux) || !taux){
                    document.getElementById('err-taux').textContent = "Le taux doit etre positif et contenir au moins 4 chiffres...";
                    document.getElementById('swal-taux').style.border = "2px solid red";
                    return false;
                }
                

                return { ...employe, nom, jour, taux };
            }
        }).then((result) => {
            if (result.isConfirmed && result.value) {
                const updatedEmploye = result.value;
                axios.put("http://localhost/vue-js/api/index.php", updatedEmploye)
                    .then(() => {
                        Swal.fire({
                            icon: 'success',
                            title: 'Modification réussie',
                            toast: true,
                            timer: 2000,
                            timerProgressBar : true,
                            position: 'bottom',
                            showConfirmButton: false
                        });
                        fetchEmployes();
                    })
                    .catch((err) => {
                        console.error("Erreur modification:", err);
                        Swal.fire("Erreur", "La modification a échoué.", "error");
                    });
            }
        });
    };

    const handleSupprimerClick = (employe) => {
        Swal.fire({
            title: `Voulez-vous vraiment supprimer ${employe.nom} ?`,
            icon: "warning",
            showCancelButton: true,
            customClass : {
                popup : "swal-form",
                confirmButton : "btn-success",
                cancelButton : "btn-primary"
            },
            confirmButtonText: 'Oui',
            cancelButtonText: "Non",
            reverseButtons: true,
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete("http://localhost/vue-js/api/index.php", {
                    data: { numemp: employe.numemp },
                })
                .then(() => {
                    Swal.fire({
                        icon: "success",
                        title: "Suppression réussie",
                        toast: true,
                        timer: 2000,
                        position: "bottom",
                        margin : "50vh",
                        showConfirmButton: false,
                    });
                    fetchEmployes();
                })
                .catch((err) => {
                    console.error("Erreur suppression:", err);
                    Swal.fire("Erreur", "Échec de la suppression.", "error");
                });
            }
        });
    };
    return (
        <>

        <div className="container-fluid w-80 mb-3" style={{marginTop :"8%"}}>
            <h2 className="text-center mb-4 text-white">Liste des employés enregistrés</h2>

            <div className="row justify-content-center mb-3">
                <div className="col-12 col-md-6">
                    <input type="text" className="form-control well-lg text-center" placeholder="Rechercher..." 
                    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
                </div>
            </div>

            <div className="table-responsive" style={{borderRadius : "10px"}}>
                <table className="table text-center table-striped table-bordered">
                    <thead>
                        <tr className="table-dark">
                            <th scope="col" className=" text-white">Numéro</th>
                            <th className=" text-white">Nom Employés</th>
                            <th className=" text-white">Nombre de jour(1)</th>
                            <th className=" text-white">Taux Journalier</th>
                            <th className=" text-white">Salaire</th>
                            <th className=" text-white">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employesFiltres.length > 0 ? (
                            employesFiltres.map((employe) => (
                                <tr key={employe.numemp}>
                                    <td>{employe.numemp}</td>
                                    <td>{employe.nom}</td>
                                    <td>{employe.jour}</td>
                                    <td>{employe.taux}</td>
                                    <td>{(employe.jour * employe.taux).toFixed(2)} Ar</td>
                                    <td>
                                        <FaEdit
                                            size={24}
                                            style={{color: "blue", cursor: "pointer"}}
                                            onClick={() => handleModifierClick(employe)}
                                        />
                                        <FaTrash
                                            size={24}
                                            style={{ color: "red", cursor: "pointer" }}
                                            onClick={() => handleSupprimerClick(employe)}
                                        />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center text-danger">
                                    Aucun employé trouvé.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
        </>
    );
}

export default Liste;
