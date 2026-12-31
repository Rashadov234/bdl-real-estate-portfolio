import FactCard from './FactCard.jsx';
import { CARD_COLORS } from '../constants/colors.js';
import { TEXT } from '../i18n/text.js';
import './Hero.css';

// One colour per fact, in the order of TEXT.hero.facts.
const FACT_COLORS = [
  CARD_COLORS.teal,
  CARD_COLORS.amber,
  CARD_COLORS.navy,
  CARD_COLORS.green,
  CARD_COLORS.red,
  CARD_COLORS.purple,
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__content">
        <h1>{TEXT.hero.title}</h1>
        <div className="hero__facts">
          {TEXT.hero.facts.map((fact, index) => (
            <FactCard
              key={fact.figure}
              color={FACT_COLORS[index]}
              title={fact.figure}
              label={fact.label}
            >
              {fact.note}
            </FactCard>
          ))}
        </div>
      </div>
    </header>
  );
}
