import React, { useState, useEffect } from 'react';
import './App.css'; 

// Importamos el JSON directamente (Gracias a Vite/Webpack esto es automático)
import datosPersonajes from './data/personajes.json'; 

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Simulamos una petición a una API con un pequeño retraso (setTimeout)
    // Esto es bueno para que se vea el efecto de "Cargando..."
    const cargarDatos = () => {
      setTimeout(() => {
        setPersonajes(datosPersonajes); // Cargamos los datos del JSON
        setCargando(false);
      }, 1000); // 1 segundo de retraso simulado
    };

    cargarDatos();
  }, []);

  // --- Vistas de Carga ---

  if (cargando) {
    return (
      <div className="app-container">
        <h2 className="loading-text">🌌 Elevando el Cosmos...</h2>
      </div>
    );
  }

  // --- Vista Principal ---

  return (
    <div className="app-container">
      <header>
        <h1>🛡️ Saint Seiya Finder</h1>
        <p>Explora el santuario y encuentra tu caballero.</p>
      </header>

      <main>
        <div className="lista-personajes">
          
          {personajes.map((personaje) => (
            <div key={personaje.id} className="personaje-card">
              
              {/* Imagen */}
              <img 
                src={personaje.imagen} 
                alt={`Imagen de ${personaje.nombre}`} 
                onError={(e) => { e.target.src = "https://via.placeholder.com/250x350?text=Cosmos+Perdido"; }} 
              />

              {/* Información */}
              <div className="info-card">
                <h3>{personaje.nombre}</h3>
                <p>⚔️ {personaje.armadura}</p>
              </div>

            </div>
          ))}

        </div>
      </main>
    </div>
  );
}

export default App;