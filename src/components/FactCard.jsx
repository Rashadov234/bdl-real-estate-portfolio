import './FactCard.css';

/** White card with a coloured line on top. `title` and `label` are bold, the rest is plain. */
export default function FactCard({ color, title, label, size = 'large', children }) {
  return (
    <div className={`fact-card fact-card--${size}`} style={{ '--card-color': color }}>
      <b className="fact-card__title">{title}</b>
      {label && <strong className="fact-card__label">{label}</strong>}
      {children}
    </div>
  );
}
