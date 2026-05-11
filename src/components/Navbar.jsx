/*
function Navbar () {
    return(
        <nav>
            <h2>Mi Navbar</h2>
        </nav>
    )
}
export default Navbar*/


import React from 'react';
import './Navbar.css'; //  Estilo dentro de la misma carpeta

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Mi Proyecto React</div>
      <ul className="nav-links">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Nosotros</a></li>
        <li><a href="#">Servicios</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;