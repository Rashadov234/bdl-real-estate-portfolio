import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles first, so that component styles can override them.
import './styles/global.css';
import App from './App.jsx';
import { DIRECTION, LANGUAGE, putLanguageInUrl } from './i18n/language.js';
import { t } from './i18n/text.js';

putLanguageInUrl();

// Arabic reads from right to left; the CSS mirrors the layout from this attribute.
document.documentElement.lang = LANGUAGE;
document.documentElement.dir = DIRECTION;
document.title = t('page.title');
document.querySelector('meta[name="description"]').content = t('page.description');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
