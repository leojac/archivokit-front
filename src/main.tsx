import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from '@app/App';
import '@styles/tema.css';
import '@styles/theme-menu.css';
import '@styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
