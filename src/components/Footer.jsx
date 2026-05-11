/*
//repaso
function Footer() {
    return(
        <footer>
        <p>@ 2026 mi proyecto React</p>
        </footer>
    )
}*/
// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2026 - Proyecto basado en React como librería de JavaScript</p>
      <p>Desarrollado siguiendo los puntos solicitados: reseña, componentes y estilos</p>
    </footer>
  );
};

export default Footer;