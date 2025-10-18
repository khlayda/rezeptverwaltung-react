//zeigt alle Lieblingsrezepte, die vom Benutzer markiert wurden.
//Die Daten kommen aus dem Redux-store und nicht direkt aus dem localStorage, aber wir 
// synchronisieren sie mit LocalStorage damit sie auch nach einem Reload erhalten bleiben
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { rezeptVonFavoritenEntfernen } from '../redux/favoritenSlice';
import RezeptKarte from '../components/RezeptKarte';
import '../pages/Favoriten.css';

function Favoriten() {
  {/* useSelector wird verwendet, um die Favoritenliste aus dem Redux-Store zu holen*/ }
  const favoritenListe = useSelector(state => state.favoriten.favoritenListe);
  {/* useDispatch erlaubt uns Aktionen wie das Entfernen eines Rezepts aus den Favoriten auszuführen*/ }
  const dispatch = useDispatch();


    {/* Funktion wird beim Klick auf den Entfernen aufgerufen*/ }
  const handleEntfernen = (id) => {
    dispatch(rezeptVonFavoritenEntfernen(id));
  };


    {/* Wenn es keine Favoriten gibt, wird ein Hinweistext angezeigt*/ }
    
    {/* Falls es Favoriten gibt, wird jede RezeptKarte angezeigt, zusammen mit einem Entfernen Button*/ }
  return (
    <div className="favoriten-seite">
      <h1>🌟 Meine Favoriten</h1>
      {favoritenListe.length === 0 ? (
        <p>Keine Favoriten gefunden.</p>
      ) : (
        <div className="favoriten-liste">
  {favoritenListe.map(rezept => (
    <div key={rezept.id} className="favoriten-eintrag">
      <div className="favoriten-karte">
        <RezeptKarte {...rezept} />
        <button onClick={() => handleEntfernen(rezept.id)} className="entfernen-button">
          🗑️ Entfernen
        </button>
      </div>
    </div>
  ))}
  </div>
)}
</div>
  );
}
export default Favoriten;
