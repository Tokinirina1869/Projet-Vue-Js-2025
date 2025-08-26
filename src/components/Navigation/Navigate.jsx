import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaList, FaUserPlus, FaChartBar} from "react-icons/fa";
// import { MdGroup } from "react-icons/md";
import '../../styles/style.css'
const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: <FaHome />, name: "Accueil" },
    { path: "/liste", icon: <FaList />, name: "Affichage" },
    { path: "/ajout", icon: <FaUserPlus />, name: "Ajout" },
    { path: "/bilan", icon: <FaUserPlus />, name: "Bilan" },
    { path: "/histogramme", icon: <FaChartBar />, name: "Histogramme" }
  ];

  return (
    <div className="sidebar nav-bar">
      <div className="sidebar-header">
        <h4 className="text-center"> <span style={{color : "orange", fontSize :"40px"}}>E</span>mployés</h4>
      </div>
      <ul className="nav-menu list">
        {navItems.map((item) => (
          <li key={item.path} className={location.pathname === item.path ? 'active' : ''}>
            <Link to={item.path}>
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navigation;
