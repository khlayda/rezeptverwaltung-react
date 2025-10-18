
// Seite zum Anzeigen und Löschen von gespeicherten Rezepten aus localStorage

import React, { useEffect, useState } from 'react';
import '../pages/RezeptLoeschen.css';

function RezeptLoeschen() {
  const [rezepte, setRezepte] = useState([]);

  // Rezepte beim Laden holen
  useEffect(() => {
    const gespeicherte = JSON.parse(localStorage.getItem('rezepte')) || [];
    setRezepte(gespeicherte);
  }, []);

  // Funktion zum Löschen
  const handleLoeschen = (id) => {
    const gefilterte = rezepte.filter((r) => r.id !== id);
    localStorage.setItem('rezepte', JSON.stringify(gefilterte));
    setRezepte(gefilterte);
    alert('✅ Rezept erfolgreich gelöscht!');
  };

  {/*Rendern des Formulars */}
  return (
    <div className="loeschen-container">
      <h2>🗑️ Rezept löschen</h2>
      {rezepte.length === 0 ? (
        <p>Keine gespeicherten Rezepte vorhanden.</p>
      ) : (
        <ul className="rezept-liste">
          {rezepte.map((r) => (
            <li key={r.id}>
              <span>{r.titel}</span>
              <button onClick={() => handleLoeschen(r.id)}>Löschen</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RezeptLoeschen;
