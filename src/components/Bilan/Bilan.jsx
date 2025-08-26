import axios from "axios";
import React, {useEffect, useState} from "react";
import '../../pages/Style/style.css';
import { useNavigate } from "react-router-dom";

const Bilan = () => {
    const [Bilan, setBilan] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect (() => {
        axios.get('http://localhost/vue-js/api/index.php?stats=1')
        .then(res => 
        { 
            setBilan(res.data);
            setLoading(false);
        })
        .catch(err =>{
            console.log(err);
        });
    },[]);
    
    if(loading || !Bilan ) return <p className="text-center text-white" style={{fontSize :"30px", position: "center"}}>Chargement.....</p> ;
    const handleHisto = () => {
        navigate('/histogramme');
    }
    return (
        <div className="container rows" style={{marginTop : "10%"}}>
            <div className="jumbotron text-center" style={{margin: "5%"}}>
                <h2 className="text-white titreBilan">Bilan</h2>
            </div>
            <div className="row">
                <div className="col-md-3 bilan">
                    <h4 className="titre text-center text-white">Salaire Minimal:</h4>
                    <p className="text-center valeur">{Bilan.salaire_min} <span>Ar</span></p>
                </div>
                <div className="col-md-3 bilan1">
                    <h4 className="titre text-center text-white">Salaire Maximal:</h4>
                    <p className="text-center valeur">{Bilan.salaire_max} <span>Ar</span></p>  
                </div>
                <div className="col-md-3 bilan2">
                    <h4 className="titre text-center text-white">Salaire Total:</h4>
                    <p className="text-center valeur">{Bilan.salaire_total} <span>Ar</span></p>
                </div>
            </div>
            <p className="text-center" style={{margin : "8px"}}>
                <button className='btn btn-success text-white dirige' onClick={handleHisto}>
                Visualisez au histogramme</button></p>
        </div>
    )
}
export default Bilan;