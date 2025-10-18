
// Redux-Slice zur Verwaltung der Favoritenliste mit Speicherung in localStorage
//Redux ist für die Verwaltung des Zustands in Echtzeit zuständig. 
//localStorage für langfristige Speicherung


import { createSlice } from '@reduxjs/toolkit';

// Favoriten aus localStorage laden, falls vorhanden – sonst leere Liste
const gespeicherteFavoriten = JSON.parse(localStorage.getItem('favoriten')) || [];

// Initialzustand mit geladenen Favoriten aus localStorage
const initialState = {
  favoritenListe: gespeicherteFavoriten
};

// Slice definieren
const favoritenSlice = createSlice({
  name: 'favoriten',
  initialState,
  reducers: {
    // Rezept zur Favoritenliste hinzufügen
    rezeptZuFavoriten: (state, action) => {
      const neuesRezept = action.payload;

      // Nur hinzufügen, wenn das Rezept noch nicht existiert
      const existiertBereits = state.favoritenListe.some(rezept => rezept.id === neuesRezept.id);
      if (!existiertBereits) {
        state.favoritenListe.push(neuesRezept);

        // In localStorage speichern
        localStorage.setItem('favoriten', JSON.stringify(state.favoritenListe));
      }
    },

    // Rezept aus der Favoritenliste entfernen
    rezeptVonFavoritenEntfernen: (state, action) => {
      const rezeptId = action.payload;

      // Rezept aus der Liste entfernen
      state.favoritenListe = state.favoritenListe.filter(rezept => rezept.id !== rezeptId);

      // Neue Liste in localStorage speichern
      localStorage.setItem('favoriten', JSON.stringify(state.favoritenListe));
    }
  }
});

// Aktionen und Reducer exportieren
export const { rezeptZuFavoriten, rezeptVonFavoritenEntfernen } = favoritenSlice.actions;
export default favoritenSlice.reducer;
