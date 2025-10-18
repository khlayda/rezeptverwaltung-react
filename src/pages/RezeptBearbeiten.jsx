
// Komponente zum Bearbeiten von Rezepten ,egal ob sie aus der JSON Datei oder aus dem LocalStorage kommen.

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import rezepteDaten from '../assets/rezepte.json';
import RezeptBild from '../components/RezeptBild';
import './RezeptBearbeiten.css';

function RezeptBearbeiten() {
  const { id } = useParams(); // ID aus der URL
  const navigate = useNavigate();

  const [rezept, setRezept] = useState(null); // Das zu bearbeitende Rezept
  const [istEditierbar, setIstEditierbar] = useState(false); // Ob Rezept gespeichert ist (localStorage)

  // useState Variablen speichern den aktuellen Zustand der Eingabefelder
  const [titel, setTitel] = useState('');
  const [beschreibung, setBeschreibung] = useState('');
  const [zutaten, setZutaten] = useState('');
  const [zubereitung, setZubereitung] = useState('');
  const [bild, setBild] = useState('');

  const imageOptions = [
    'brik.jpg',
    'chakchouka.jpg',
    'couscous.jpg',
    'datteln.jpg',
    'fricassee.jpg',
    'spaghetti.jpg'
  ];

  // Diese Funktion wird beim Laden de Seite aufgerufen
  //sucht das Rezept mit passender ID entweder aus der rezepte.json oder aus dem localStorage
  
  useEffect(() => {
    const gespeicherte = JSON.parse(localStorage.getItem('rezepte')) || [];
    const jsonRezepte = rezepteDaten;

    const gefunden = [...gespeicherte, ...jsonRezepte].find(
      (r) => r.id.toString() === id
    );
{/*Danach werden die Formularfelder mit den Werten des gefundenen Rezepts befüllt */}
    if (gefunden) {
      setRezept(gefunden);
      setIstEditierbar(gespeicherte.some((r) => r.id.toString() === id)); // Nur localStorage-Rezepte sind editierbar

      setTitel(gefunden.titel);
      setBeschreibung(gefunden.beschreibung);
      setZutaten(
        Array.isArray(gefunden.zutaten) ? gefunden.zutaten.join(', ') : gefunden.zutaten
      );
      setZubereitung(
        Array.isArray(gefunden.zubereitung)
          ? gefunden.zubereitung.join(', ')
          : gefunden.zubereitung
      );
      setBild(gefunden.bild);
    }
  }, [id]);

  // Speichern von Änderungen in localStorage
  //Nach dem Speichern zur Startseite zurückkehren
  const handleSpeichern = () => {
    const neueDaten = {
      ...rezept,
      titel,
      beschreibung,
      zutaten: zutaten.split(',').map((z) => z.trim()),
      zubereitung: zubereitung.split(',').map((z) => z.trim()),
      bild
    };

    const gespeicherte = JSON.parse(localStorage.getItem('rezepte')) || [];

    const aktualisiert = gespeicherte.some((r) => r.id.toString() === id)
      ? gespeicherte.map((r) => (r.id.toString() === id ? neueDaten : r))
      : [...gespeicherte, neueDaten];

    localStorage.setItem('rezepte', JSON.stringify(aktualisiert));
    alert('Rezept erfolgreich gespeichert.');
    navigate('/');
  };

  if (!rezept) return <p>⏳ Rezept wird geladen...</p>;

  return (
    <div className="bearbeiten-container">
      <h1>🛠️ Rezept bearbeiten</h1>

      {/* Bildvorschau */}
      <RezeptBild bild={bild} titel={titel} />

      {/* Bearbeitungsformular */}
      <div className="formular">
        <label>Titel:</label>
        <input
          value={titel}
          onChange={(e) => setTitel(e.target.value)}
          readOnly={!istEditierbar}
        />

        <label>Beschreibung:</label>
        <textarea
          value={beschreibung}
          onChange={(e) => setBeschreibung(e.target.value)}
          readOnly={!istEditierbar}
        />

        <label>Zutaten (durch Komma trennen):</label>
        <textarea
          value={zutaten}
          onChange={(e) => setZutaten(e.target.value)}
          readOnly={!istEditierbar}
        />

        <label>Zubereitung (durch Komma trennen):</label>
        <textarea
          value={zubereitung}
          onChange={(e) => setZubereitung(e.target.value)}
          readOnly={!istEditierbar}
        />

        <label>Bild auswählen:</label>
        <select
          value={bild}
          onChange={(e) => setBild(e.target.value)}
          disabled={!istEditierbar}
        >
          {imageOptions.map((img) => (
            <option key={img} value={img}>
              {img}
            </option>
          ))}
        </select>

        {/* Speichern nur anzeigen, wenn bearbeitbar */}
        {istEditierbar && (
          <button onClick={handleSpeichern}>💾 Speichern</button>
        )}
      </div>
    </div>
  );
}

export default RezeptBearbeiten;
