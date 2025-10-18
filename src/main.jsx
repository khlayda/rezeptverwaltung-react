// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';

// Redux-Provider importieren
import { Provider } from 'react-redux';
import store from "./redux/store";


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Redux-Provider um die gesamte App */}
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
