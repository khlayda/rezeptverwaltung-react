// Komponente zum Hinzufügen eines neuen Rezepts

import React, { useState } from 'react';
import "../pages/RezeptHinzufuegen.css";
function RezeptHinzufuegen() {
  // Jede dieser States entspricht einem Eingabefeld im Formular
  //Der Benutzer füllt die Felder aus, und die Eingaben werden in diesen States gespeichert
  const [titel, setTitel] = useState('');
  const [beschreibung, setBeschreibung] = useState('');
  const [zutaten, setZutaten] = useState('');
  const [zubereitung, setZubereitung] = useState('');
  const [bild, setBild] = useState(''); 

  // Funktion beim Abschicken des Formulars
  const handleSubmit = (e) => {
    e.preventDefault(); // Standardverhalten stoppen

    // Das Rezept wird als Objekt erstellt
    const neuesRezept = {
      id: Date.now(), // einzigartige ID basierend auf Zeit
      titel,
      beschreibung,
      bild, // Bild-URL wird direkt gespeichert
      zutaten: zutaten.split(',').map(z => z.trim()), // Zutaten aus Textfeld, getrennt durch Komma, w
      zubereitung: zubereitung.split('.').map(s => s.trim()).filter(Boolean) // Schritte aus Textfeld, getrennt durch Punkt
    };

    // Vorher gespeicherte Rezepte holen
    const gespeicherteRezepte = JSON.parse(localStorage.getItem('rezepte')) || [];

    // Neues Rezept zur Liste hinzufügen
    const neueListe = [...gespeicherteRezepte, neuesRezept];

    // In localStorage speichern
    localStorage.setItem('rezepte', JSON.stringify(neueListe));

    // Formular zurücksetzen
    setTitel('');
    setBeschreibung('');
    setZutaten('');
    setZubereitung('');
    setBild('');

    alert(' Rezept erfolgreich hinzugefügt!');
  };

  {/*Rendern des Formulars */}
  return (
    <div className="formular-container">
      <h2>➕ Neues Rezept hinzufügen</h2>

      <form onSubmit={handleSubmit} className="rezept-formular">
        {/* Titel */}
        <label>Titel des Rezepts:</label>
        <input
          type="text"
          value={titel}
          onChange={(e) => setTitel(e.target.value)}
          placeholder="z.B. Brik oder Couscous"
          required
        />

        {/* Beschreibung */}
        <label>Kurze Beschreibung:</label>
        <textarea
          value={beschreibung}
          onChange={(e) => setBeschreibung(e.target.value)}
          placeholder="z.B. Ein knuspriger Snack mit Ei und Harissa"
          required
        />

        {/* Bild-URL */}
        <label>Bild (URL):</label>
        <input
          type="text"
          value={bild}
          onChange={(e) => setBild(e.target.value)}
          placeholder="Bild-URL eingeben"
          required
        />

        {/* Vorschau des Bildes, wenn vorhanden */}
        {bild && (
          <div className="bild-vorschau">
            <img src={bild} alt="Rezeptvorschau" style={{ maxWidth: '200px', marginTop: '10px' }} />
          </div>
        )}

        {/* Zutaten */}
        <label>Zutaten (mit Komma trennen):</label>
        <input
          type="text"
          value={zutaten}
          onChange={(e) => setZutaten(e.target.value)}
          placeholder="Mehl, Wasser, Hefe"
          required
        />

        {/* Zubereitung */}
        <label>Zubereitung (Sätze mit Punkt trennen):</label>
        <textarea
          value={zubereitung}
          onChange={(e) => setZubereitung(e.target.value)}
          placeholder="Mischen. Kneten. Backen."
          required
        />

        {/* Button zum Speichern */}
        <button type="submit">💾 Rezept speichern</button>
      </form>
    </div>
  );
}

export default RezeptHinzufuegen;
