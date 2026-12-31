import FactCard from './FactCard.jsx';
import { getCardColor } from '../constants/colors.js';
import { KEY_FIGURES } from '../content/database.js';
import { localized } from '../i18n/language.js';
import { t } from '../i18n/text.js';
import './KeyFiguresSection.css';

export default function KeyFiguresSection() {
  return (
    <section id="key-figures">
      <h2>{t('keyFigures.title')}</h2>
      <div className="key-figures">
        {KEY_FIGURES.map((figure) => (
          <FactCard
            key={figure.id}
            color={getCardColor(figure.colorId)}
            title={localized(figure, 'title')}
            size="small"
          >
            {localized(figure, 'text')}
          </FactCard>
        ))}
      </div>
    </section>
  );
}
