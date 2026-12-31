import FactCard from './FactCard.jsx';
import { CARD_COLORS } from '../constants/colors.js';
import './KeyFiguresSection.css';

const KEY_FIGURES = [
  {
    title: '13.2 km²',
    text: 'One rain-fed grain field in Tfail, Baalbek: 13,201,138 m².',
    color: CARD_COLORS.teal,
  },
  {
    title: 'Bekaa',
    text: '43.3 million m², or 80.3% of all land, in only 61 of the 1,260 records.',
    color: CARD_COLORS.amber,
  },
  {
    title: 'The North',
    text: '646 records, 51% of the portfolio, but 6.8% of the land.',
    color: CARD_COLORS.navy,
  },
  {
    title: 'Saydnaya, Akkar',
    text: '251 parcels that add up to just 469,473 m².',
    color: CARD_COLORS.green,
  },
  {
    title: '8,852 m²',
    text: 'All the land in Beirut: 84 records on little more than one football pitch of land. The holdings there are floors, not ground.',
    color: CARD_COLORS.red,
  },
  {
    title: 'Moussaitbeh',
    text: '10,181 m² of floors in one Beirut zone, the most of any zone.',
    color: CARD_COLORS.purple,
  },
];

export default function KeyFiguresSection() {
  return (
    <section id="key-figures">
      <h2>Key figures</h2>
      <div className="key-figures">
        {KEY_FIGURES.map((figure) => (
          <FactCard key={figure.title} color={figure.color} title={figure.title} size="small">
            {figure.text}
          </FactCard>
        ))}
      </div>
    </section>
  );
}
