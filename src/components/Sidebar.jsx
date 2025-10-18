
// für die Navigation zwischen den Seiten (Startseite, Rezept hinzufügen, Favoriten, Bearbeiten usw.)

import React from 'react';
import { Link } from 'react-router-dom';
import '../components/Sidebar.css'; // Externes CSS für Styling

function Sidebar() {
  return (
    <nav className="sidebar">
      {/* Titel oder Logo */}
      <h2 className="logo">🍽️ RezeptApp</h2>

      {/* Navigationslinks */}
      <ul className="nav-links">
        <li>
          <Link to="/">🏠 Startseite</Link>
        </li>
        <li>
          <Link to="/rezept-hinzufuegen">➕ Rezept hinzufügen</Link>
        </li>
      
        <li>
          <Link to="/rezept-loeschen">🗑️ Rezept löschen</Link>
        </li>

        {/* Neuer Link zur Favoriten-Seite */}
        <li>
          <Link to="/favoriten">❤️ Favoriten</Link>
        </li>

        <li>
          <Link to="/ueber-uns">ℹ️ Über uns</Link>
        </li>
        <li>
          <Link to="/kontakt">📞 Kontakt</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;


