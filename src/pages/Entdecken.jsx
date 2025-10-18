
//Diese Seite lädt alle Rezepte aus JSON und localStorage, kombiniert sie und speichert sie im State.
// sie enthält eine Suchfunktion über useState, um Rezepte dynamisch zu filtern

import { useEffect, useState } from 'react';
import '../index.css';
import '../pages/Entdecken.css';
import RezeptKarte from '../components/RezeptKarte';
import rezepteDaten from '../assets/rezepte.json';

function Entdecken() {
  // Zustand für alle verfügbaren Rezepte (JSON + localStorage)
  const [alleRezepte, setAlleRezepte] = useState([]);

  // Zustand für den Suchbegriff (vom Input-Feld)
  const [suchbegriff, setSuchbegriff] = useState('');

  // Beim Laden der Komponente: JSON + localStorage kombinieren
  useEffect(() => {
    const gespeicherteRezepte = JSON.parse(localStorage.getItem('rezepte')) || [];
    const kombinierteRezepte = [...rezepteDaten, ...gespeicherteRezepte];
    setAlleRezepte(kombinierteRezepte);
  }, []);

  // Filterung basierend auf dem Suchbegriff (Case-insensitive)
  const gefilterteRezepte = alleRezepte.filter((rezept) =>
    rezept.titel.toLowerCase().includes(suchbegriff.toLowerCase())
  );

  return (
    <div className="entdecken-container">
      <h1>🍽️ Entdecke neue Rezepte</h1>

      {/* Suchfeld */}
      <input
        type="text"
        placeholder="🔍 Nach Rezept suchen..."
        value={suchbegriff}
        onChange={(e) => setSuchbegriff(e.target.value)}
        className="suchfeld"
      />

      {/* die gefilterten Rezept werden als Rezeptkarte angezeigt*/}
      <div className="rezepte-grid">
        {gefilterteRezepte.map((rezept) => (
          <RezeptKarte
            key={rezept.id}
            id={rezept.id}
            bild={rezept.bild}
            titel={rezept.titel}
            beschreibung={rezept.beschreibung}
          />
        ))}
      </div>
    </div>
  );
}

export default Entdecken;
