import FactCard from './FactCard.jsx';
import { CARD_COLORS } from '../constants/colors.js';
import { TEXT } from '../i18n/text.js';
import './KeyFiguresSection.css';

// One colour per figure, in the order of TEXT.keyFigures.figures.
const FIGURE_COLORS = [
  CARD_COLORS.teal,
  CARD_COLORS.amber,
  CARD_COLORS.navy,
  CARD_COLORS.green,
  CARD_COLORS.red,
  CARD_COLORS.purple,
];

export default function KeyFiguresSection() {
  return (
    <section id="key-figures">
      <h2>{TEXT.keyFigures.title}</h2>
      <div className="key-figures">
        {TEXT.keyFigures.figures.map((figure, index) => (
          <FactCard
            key={figure.title}
            color={FIGURE_COLORS[index]}
            title={figure.title}
            size="small"
          >
            {figure.text}
          </FactCard>
        ))}
      </div>
    </section>
  );
}
