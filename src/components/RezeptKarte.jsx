
// Wiederverwendbare Komponente , zeigt jedes Rezept als eigene Karte mit Bild, Beschreibung und drei Buttons: Mehr erfahren, Favorit, Bearbeiten

import React from 'react';
import { useDispatch } from 'react-redux';
import { rezeptZuFavoriten } from '../redux/favoritenSlice'; // Redux-Action zum Hinzufügen
import { Link } from 'react-router-dom';
import './RezeptKarte.css';
import RezeptBild from './RezeptBild'; // Wiederverwendbare Bild-Komponente

function RezeptKarte({ id, bild, titel, beschreibung }) {
  // useDispatch-Hook verwenden, um Aktionen an den Redux-Store zu senden
  const dispatch = useDispatch();

  // Funktion zum Hinzufügen eines Rezepts zu den Favoriten
  // Mit Klick auf "Favorit" wird das Rezept im Redux-State und im localStorage gespeichert
  const handleFavoritClick = () => {
    dispatch(rezeptZuFavoriten({ id, bild, titel, beschreibung }));
    alert("❤️ Zum Favoriten hinzugefügt!");
  };

  return (
    <div className="rezept-karte">
      {/*Jede Karte lädt das Rezeptbild über RezeptBild*/}
      <RezeptBild bild={bild} titel={titel} />

      {/* Rezept-Infos */}
      <div className="rezept-inhalt">
        {/* Rezepttitel */}
        <h2>{titel}</h2>

        {/* Kurzbeschreibung */}
        <p>{beschreibung}</p>

        {/* Zwei Buttons: Details und Favorit */}
        <div className="karten-buttons">
          {/* Link zur Detailseite */}
          <Link to={`/rezept/${id}`} className="details-button">
            Mehr erfahren
          </Link>

          {/* Button zum Hinzufügen zu den Favoriten */}
          <button onClick={handleFavoritClick} className="favorit-button">
            ❤️ Favorit
          </button>

       {/* Button zum bearbeiten */}
          <Link to={`/rezept-bearbeiten/${id}`} className="rezept-button">
          ✏️ Bearbeiten
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RezeptKarte;
