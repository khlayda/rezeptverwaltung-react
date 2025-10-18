import React from 'react';
import { useParams } from 'react-router-dom';
import rezepteDaten from '../assets/rezepte.json';
import './RezeptDetails.css';

// Komponentezeigt alle Details eines Rezepts an.
//wird verwendet, wenn der Bentutzer auf Mehr Erfahren klickt

function RezeptDetails() {
  //holen die id des Rezepts aus der URL mit Hilfe von useParams von React Router
  const { id } = useParams();

  // Rezepte aus localStorage laden
  const gespeicherteRezepte = JSON.parse(localStorage.getItem('rezepte')) || [];

  // Alle Rezepte kombinieren aus rezepte.JSON mit denen aus dem lokale
  const alleRezepte = [...rezepteDaten, ...gespeicherteRezepte];

  // Rezept mit passender ID finden (ID ist eine Zahl)
  const rezept = alleRezepte.find((r) => r.id.toString() === id);

  if (!rezept) {
    return <div>❌ Rezept nicht gefunden.</div>;
  }

  // Bild-URL korrekt auflösen, je nach Quelle
  const bildURL = rezept.bild?.startsWith('http')
    ? rezept.bild
    : new URL(`../assets/images/${rezept.bild}`, import.meta.url).href;


    //inhalt anzeigen
  return (
    <div className="rezept-details-container">
      <h2>{rezept.titel}</h2>

      {/* Bild mit separatem Stil */}
      <img
        src={bildURL}
        alt={rezept.titel}
        className="rezept-details-bild"
      />

      <p>{rezept.beschreibung}</p>

      <h3>Zutaten:</h3>
      <ul>
        {rezept.zutaten.map((zutat, index) => (
          <li key={index}>{zutat}</li>
        ))}
      </ul>

      <h3>Zubereitung:</h3>
      <ol>
        {rezept.zubereitung.map((schritt, index) => (
          <li key={index}>{schritt}</li>
        ))}
      </ol>
    </div>
  );
}

export default RezeptDetails;
