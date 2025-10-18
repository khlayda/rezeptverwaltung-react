// App.jsx
// Hauptkomponente mit allen Seitenrouten
//ich habe mit react-router-dom verschiedene Routen definiert

import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Entdecken from './pages/Entdecken';
import RezeptDetails from './pages/RezeptDetails';
import RezeptHinzufuegen from './pages/RezeptHinzufuegen';
import UeberUns from './pages/UeberUns';
import Kontakt from './pages/Kontakt';
import RezeptLoeschen from './pages/RezeptLoeschen';
import Favoriten from './pages/Favoriten';
import RezeptBearbeiten from './pages/RezeptBearbeiten';

import './index.css';

function App() {
  return (
    
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Entdecken />} />
            <Route path="/rezept/:id" element={<RezeptDetails />} />
            <Route path="/rezept-hinzufuegen" element={<RezeptHinzufuegen />} />
            <Route path="/rezept-loeschen" element={<RezeptLoeschen />} /> {/* Neue Route */}
            <Route path="/rezept-bearbeiten/:id" element={<RezeptBearbeiten />} /> {/* Neue Route */}
            <Route path="/favoriten" element={<Favoriten />} /> {/* Neue Route */}
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/kontakt" element={<Kontakt />} />
           
          </Routes>
        </main>
      </div>
    
  );
}

export default App;
