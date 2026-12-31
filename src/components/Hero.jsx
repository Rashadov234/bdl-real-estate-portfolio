import FactCard from './FactCard.jsx';
import { getCardColor } from '../constants/colors.js';
import { HERO_FACTS } from '../content/database.js';
import { localized } from '../i18n/language.js';
import { t } from '../i18n/text.js';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__content">
        <h1>{t('hero.title')}</h1>
        <div className="hero__facts">
          {HERO_FACTS.map((fact) => (
            <FactCard
              key={fact.id}
              color={getCardColor(fact.colorId)}
              title={localized(fact, 'figure')}
              label={localized(fact, 'label')}
            >
              {localized(fact, 'note')}
            </FactCard>
          ))}
        </div>
      </div>
    </header>
  );
}
