// RezeptBild.jsx
// Komponente zur Anzeige eines Rezeptbildes, egal ob lokal oder extern

import React from 'react';

function RezeptBild({ bild, titel }) {
  let bildPfad = '';

  // Prüfen, ob das Bild eine URL ist (externe Quelle)
  if (bild && bild.startsWith('http')) {
    bildPfad = bild; // Direkt verwenden
  } else {
    try {
      // Lokales Bild aus assets/images laden
      bildPfad = new URL(`../assets/images/${bild}`, import.meta.url).href;
    } catch (error) {
      console.error('Bild konnte nicht geladen werden:', bild);
      bildPfad = ''; // Leerer Pfad im Fehlerfall
    }
  }

  // Rückgabe des Bild-Elements
  return <img src={bildPfad} alt={titel} className="rezept-bild" />;
}

export default RezeptBild;
