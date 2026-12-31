import FactCard from './FactCard.jsx';
import { CARD_COLORS } from '../constants/colors.js';
import './Hero.css';

const HERO_FACTS = [
  {
    figure: '1,260',
    label: 'Records',
    note: 'Every property the bank disclosed',
    color: CARD_COLORS.teal,
  },
  {
    figure: '53.9 km²',
    label: 'Land',
    note: 'Four fifths of it is in Bekaa',
    color: CARD_COLORS.amber,
  },
  {
    figure: '82,153 m²',
    label: 'Built floors',
    note: '45% of it is in Beirut',
    color: CARD_COLORS.navy,
  },
  {
    figure: '6',
    label: 'Governorates',
    note: 'The North has the most records',
    color: CARD_COLORS.green,
  },
  { figure: '20', label: 'Districts', note: 'Six others have no records', color: CARD_COLORS.red },
  {
    figure: '142',
    label: 'Cadastral zones',
    note: 'Tfail alone has 77% of the land',
    color: CARD_COLORS.purple,
  },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__content">
        <h1>What does Lebanon's central bank own?</h1>
        <div className="hero__facts">
          {HERO_FACTS.map((fact) => (
            <FactCard key={fact.label} color={fact.color} title={fact.figure} label={fact.label}>
              {fact.note}
            </FactCard>
          ))}
        </div>
      </div>
    </header>
  );
}
