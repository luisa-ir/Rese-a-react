/*//repaso
function SecondSection() {
    return(
        <section>
            <h2>segunda seccion</h2>
            <p>
                los componentes permiten dividir la interfaz en partes reutilizables.
            </p>
        </section>
    )
}*/
// src/components/SecondSection.jsx
import React from 'react';
import './SecondSection.css';

const SecondSection = () => {
  return (
    <section className="second-section">
      <h2>Segunda Sección - Información Complementaria</h2>
      <div className="contenido-bloques">
        <div className="bloque">
          <h3>Característica 1</h3>
          <p>Detalle de la segunda sección, se usa para ampliar información.</p>
        </div>
        <div className="bloque">
          <h3>Característica 2</h3>
          <p>Al ser componente, puedo duplicar o modificar este contenido fácilmente.</p>
        </div>
      </div>
    </section>
  );
};

export default SecondSection;
