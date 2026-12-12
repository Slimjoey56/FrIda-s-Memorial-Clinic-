/**
 * Application entry point: loads global styles and mounts <App /> inside the
 * router.
 *
 * HashRouter is used instead of BrowserRouter because GitHub Pages serves static
 * files only. Hash URLs (/#/services) keep deep links and page refreshes working
 * without any server-side rewrite rules.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import './index.css';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
