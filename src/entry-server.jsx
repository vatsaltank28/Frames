import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
export { meta, SITE, contact } from './data.js';
export const render = url => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
