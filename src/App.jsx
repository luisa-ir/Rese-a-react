/*//import traer componentes desde otro archivo
import Navbar from "./components/Navbar"
import MainSection from "./components/MainSection"
import SecondSection from "./components/SecondSection"
import Aside from "./components/Aside"
import Footer from "./components/Footer"


function App() {
  return (
    <div>
      <Navbar />
      <MainSection />
      <SecondSection />
      <Aside />
      <Footer />
    </div>
  )
}
//permite usar el componente en otros archivos
export default App*/
// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import MainSection from './components/MainSection';
import SecondSection from './components/SecondSection';
import Aside from './components/Aside';
import Footer from './components/Footer';
import './App.css'; /* Estilos globales */

function App() {
  return (
    <div className="app-contenedor">
      <Navbar />
      <div className="contenido-principal">
        <main className="zona-central">
          <MainSection />
          <SecondSection />
        </main>
        <Aside />
      </div>
      <Footer />
    </div>
  );
}

export default App;
