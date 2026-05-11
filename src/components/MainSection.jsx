/*import React from 'react';
import './MainSection.css';

function MainSection() {
    return(
        
        <main className="main-section">
            
            <h2>seccion principal</h2>
            <p>
                React es una librería de código abierto desarrollada por Meta (anteriormente Facebook) en 2013, diseñada específicamente para construir interfaces de usuario (IU) y componentes interactivos en aplicaciones web, móviles o de escritorio. A diferencia de los frameworks completos, React se centra exclusivamente en la capa de presentación, lo que permite integrarlo con otras herramientas o tecnologías según las necesidades del proyecto.
            </p>
        </main>
    )
}*/

// src/components/MainSection.jsx

import React from 'react';
import './MainSection.css';

const MainSection = () => {
  return (
    <section className="main-section">
      <h1>Sección Principal - Contenido Central</h1>
      <p>
        Esta es la zona más importante. Aquí va el contenido principal de la página, 
        información destacada, mensajes o lo más relevante para el usuario. 
        En React, este bloque es un componente independiente y reutilizable.<br>
        Es fundamental diferenciarla: NO es un framework completo (como Angular o Vue), sino solo 
        una librería especializada en la capa de presentación. Esto significa que solo se encarga
        de lo que ve el usuario, y para otras cosas (rutas, peticiones a servidores, gestión de datos)
        se combina con otras herramientas, lo que le da mucha flexibilidad.
      </br></p>
      
       
      <button className="btn">Ver más detalles</button>
    </section>
  );
};

export default MainSection;
