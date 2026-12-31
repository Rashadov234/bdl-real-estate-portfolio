import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles first, so that component styles can override them.
import './styles/global.css';
import App from './App.jsx';
import { IS_ARABIC, LANGUAGE, putLanguageInUrl } from './i18n/language.js';
import { TEXT } from './i18n/text.js';

putLanguageInUrl();

// Arabic reads from right to left; the CSS mirrors the layout from this attribute.
document.documentElement.lang = LANGUAGE;
document.documentElement.dir = IS_ARABIC ? 'rtl' : 'ltr';
document.title = TEXT.page.title;
document.querySelector('meta[name="description"]').content = TEXT.page.description;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
