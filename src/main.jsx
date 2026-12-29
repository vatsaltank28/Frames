import '@fontsource-variable/tiktok-sans/wdth.css';
import './style.css';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
const el = document.getElementById('root'), app = <BrowserRouter><App /></BrowserRouter>;
if (el.firstElementChild) hydrateRoot(el, app); else createRoot(el).render(app);
