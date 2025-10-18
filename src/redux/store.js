
// Zentrale Konfiguration des Redux-Stores
//erstellt einen globalen Store für die Anwendung
//Diese store wird später mit Provider in der App verwendet, damit alle Komponents darauf zugreifen können.

import { configureStore } from '@reduxjs/toolkit';
import favoritenReducer from './favoritenSlice';

// Der Store verwaltet alle globalen Zustände der Anwendung
const store = configureStore({
  reducer: {
    // Registrierung des Favoriten-Slices unter dem Schlüssel "favoriten"
    favoriten: favoritenReducer,
  },
});

export default store;
