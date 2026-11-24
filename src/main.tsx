import React from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './App';
import {ThemeProvider} from './theme';
import 'lenis/dist/lenis.css';
import './styles.css';
import './adaptation.css';
import './theme.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><ThemeProvider><App/></ThemeProvider></React.StrictMode>);
