import React from 'react';
import {createRoot} from 'react-dom/client';
import {h} from './h.js';
import App from './App.js';
import './styles.css';
createRoot(document.getElementById('root')).render(h`<${App}/>`);
