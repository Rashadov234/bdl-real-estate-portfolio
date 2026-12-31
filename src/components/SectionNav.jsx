import { TEXT } from '../i18n/text.js';
import './SectionNav.css';

export default function SectionNav() {
  return (
    <nav className="section-nav" aria-label={TEXT.sectionNav.label}>
      <a href="#portfolio">
        <span className="section-nav__label">{TEXT.sectionNav.portfolio}</span>
        <span className="section-nav__icon">
          <svg viewBox="0 0 24 24">
            <path d="M4 4v16M8 6h12M8 12h8M8 18h4" />
          </svg>
        </span>
      </a>
      <a href="#key-figures">
        <span className="section-nav__label">{TEXT.sectionNav.keyFigures}</span>
        <span className="section-nav__icon">
          <svg viewBox="0 0 24 24">
            <circle cx="8" cy="15" r="5" />
            <path d="m12 11 8-8M17 6l3 3" />
          </svg>
        </span>
      </a>
      <a href="#records">
        <span className="section-nav__label">{TEXT.sectionNav.records}</span>
        <span className="section-nav__icon">
          <svg viewBox="0 0 24 24">
            <path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h4" />
          </svg>
        </span>
      </a>
    </nav>
  );
}
