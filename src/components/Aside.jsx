/*function Aside() {
    return(
        <aside>
            <h3>informacion extra</h3>
            <p>este es un panel lateral</p>
        </aside>
    )
}*/

// src/components/Aside.jsx
import React from 'react';
import './Aside.css';

const Aside = () => {
  return (
    <aside className="aside">
      <h3>Barra Lateral - Aside</h3>
      <div className="widget">
        <h4>Enlaces útiles</h4>
        <ul>
          <li><a href="#">Documentación React</a></li>
          <li><a href="#">Tutoriales</a></li>
          <li><a href="#">Ejemplos</a></li>
        </ul>
      </div>
      <div className="widget">
        <h4>Información extra</h4>
        <p>Espacio para menús secundarios, anuncios o datos adicionales.</p>
      </div>
    </aside>
  );
};

export default Aside;