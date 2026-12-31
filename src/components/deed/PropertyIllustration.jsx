import { placeName } from '../../i18n/language.js';
import { TEXT } from '../../i18n/text.js';
import './PropertyIllustration.css';

const OUTLINE = { stroke: '#1e3a5f', strokeWidth: 3 };
const FLOOR_HEIGHT = 24;
const GROUND_LINE = 180;

/* ---------- Building blocks ---------- */

function Sky() {
  return (
    <>
      <rect width="640" height="200" fill="#cfeaf2" />
      <circle cx="540" cy="48" r="24" fill="#f3c969" />
      <path d="M0 130 120 70l90 50L330 50l130 75 90-40 90 45v70H0z" fill="#a9c9d6" />
    </>
  );
}

function Ground({ color }) {
  return <rect y="140" width="640" height="60" fill={color} />;
}

function Tree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-4" y="0" width="8" height="24" fill="#7b5a3c" />
      <circle cy="-12" r="21" fill="#4f8a4c" />
      <circle cx="-14" cy="0" r="14" fill="#5d9b59" />
      <circle cx="14" cy="0" r="14" fill="#437a41" />
    </g>
  );
}

/** Block of flats. `litFloor` counts from the top, starting at 0. */
function Building({ x, width, floors, color = '#f8fbfc', litFloor }) {
  const top = GROUND_LINE - floors * FLOOR_HEIGHT;
  const windowsPerFloor = Math.floor(width / 28);
  const windows = [];

  for (let floor = 0; floor < floors; floor += 1) {
    for (let position = 0; position < windowsPerFloor; position += 1) {
      windows.push(
        <rect
          key={`${floor}-${position}`}
          x={x + 9 + position * 28}
          y={top + 6 + floor * FLOOR_HEIGHT}
          width="13"
          height="13"
          fill={floor === litFloor ? '#f3c969' : '#5bb2c6'}
        />,
      );
    }
  }

  return (
    <>
      <rect x={x} y={top} width={width} height={floors * FLOOR_HEIGHT} fill={color} {...OUTLINE} />
      {windows}
    </>
  );
}

/* ---------- Land ---------- */

function GrainField() {
  return (
    <>
      <Ground color="#d9b04c" />
      {Array.from({ length: 44 }, (_, index) => (
        <g key={index}>
          <path d={`M${index * 15} 200q3-28 8-46`} stroke="#b98a25" strokeWidth="3" fill="none" />
          <ellipse cx={index * 15 + 8} cy="150" rx="4" ry="10" fill="#efc869" />
        </g>
      ))}
    </>
  );
}

function Woodland() {
  return (
    <>
      <Ground color="#a9bf7a" />
      {[50, 120, 200, 280, 350, 430, 510, 590].map((x, index) => (
        <Tree key={x} x={x} y={150 + (index % 3) * 10} scale={0.9 + (index % 2) * 0.25} />
      ))}
    </>
  );
}

function RockyLand() {
  return (
    <>
      <Ground color="#cdbfa8" />
      {[60, 170, 250, 360, 470, 570].map((x, index) => {
        const extraHeight = (index % 3) * 14;
        return (
          <path
            key={x}
            d={`M${x - 40} 190l18-${34 + extraHeight} 24-10 26 22 14 ${22 + extraHeight}z`}
            fill="#9a8f80"
            stroke="#7d7365"
            strokeWidth="2"
          />
        );
      })}
    </>
  );
}

function WaterWell() {
  return (
    <>
      <Ground color="#cdbb8c" />
      <path d="M280 180v-45h80v45zM270 132h100" fill="#9fb6c4" stroke="#1e3a5f" strokeWidth="4" />
      <path d="M288 132V88h64v44M320 88v28" stroke="#7b5a3c" strokeWidth="5" fill="none" />
    </>
  );
}

function LandWithHouse() {
  return (
    <>
      <Ground color="#cdbb8c" />
      <path d="M250 180v-52h140v52z" fill="#f8fbfc" {...OUTLINE} />
      <path d="M238 130 320 86l82 44z" fill="#c25b5b" />
      <rect x="306" y="148" width="28" height="32" fill="#1e3a5f" />
    </>
  );
}

function EmptyPlot() {
  const cornerPosts = [
    [150, 188],
    [210, 150],
    [440, 150],
    [500, 188],
  ];
  return (
    <>
      <Ground color="#c9cf9a" />
      <path d="M150 188 210 150h230l60 38z" fill="#dfe0ae" {...OUTLINE} strokeDasharray="9 7" />
      {cornerPosts.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}v-20`} stroke="#c25b5b" strokeWidth="6" />
      ))}
    </>
  );
}

// The first scene with a word that appears in the Arabic description is used.
const LAND_SCENES = [
  { words: ['حبوب'], Scene: GrainField }, // grain
  { words: ['سنديان', 'مشجر', 'حرج', 'زيتون'], Scene: Woodland }, // oak, wooded, forest, olive
  { words: ['صخر'], Scene: RockyLand }, // rock
  { words: ['بئر'], Scene: WaterWell }, // well
  { words: ['فيها بناء', 'ضمنها بناء'], Scene: LandWithHouse }, // has a building on it
];

function Land({ description }) {
  const match = LAND_SCENES.find(({ words }) => words.some((word) => description.includes(word)));
  const Scene = match?.Scene ?? EmptyPlot;
  return <Scene />;
}

/* ---------- Built property ---------- */

function Shop() {
  return (
    <>
      <Building x={120} width={400} floors={3} />
      <rect x="150" y="136" width="340" height="44" fill="#f3c969" {...OUTLINE} />
      <path d="M142 136h356l-12-18H154z" fill="#0c9fc1" />
      <path d="M320 136v44" {...OUTLINE} />
    </>
  );
}

function Warehouse() {
  return (
    <>
      <path d="M120 180V96l200-44 200 44v84z" fill="#dce8ee" {...OUTLINE} />
      <path
        d="M240 180v-60h160v60zM240 134h160M240 148h160M240 162h160"
        fill="#5bb2c6"
        {...OUTLINE}
      />
    </>
  );
}

function Bank() {
  return (
    <>
      <path d="M170 86 320 34l150 52z" fill="#dce8ee" {...OUTLINE} />
      <path d="M180 180V90h280v90" fill="#f8fbfc" {...OUTLINE} />
      <path d="M210 92v88M255 92v88M385 92v88M430 92v88" stroke="#9fb6c4" strokeWidth="16" />
      <rect x="298" y="118" width="44" height="62" fill="#1e3a5f" />
    </>
  );
}

function FuelStation() {
  return (
    <>
      <rect x="180" y="70" width="280" height="24" fill="#c25b5b" />
      <path d="M210 94v86M430 94v86" stroke="#1e3a5f" strokeWidth="8" />
      <rect x="290" y="120" width="44" height="60" rx="5" fill="#f8fbfc" {...OUTLINE} />
      <rect x="298" y="128" width="28" height="16" fill="#5bb2c6" />
    </>
  );
}

function HouseWithTrees({ floors }) {
  return (
    <>
      <Building x={170} width={300} floors={floors} color="#f4e6c8" />
      <Tree x={110} y={155} />
      <Tree x={535} y={155} scale={1.1} />
    </>
  );
}

function CityBlock() {
  return (
    <>
      <Building x={80} width={120} floors={4} color="#dce8ee" />
      <Building x={230} width={180} floors={6} litFloor={2} />
      <Building x={440} width={130} floors={5} color="#dce8ee" />
    </>
  );
}

function BuiltProperty({ typeId }) {
  switch (typeId) {
    case 'store':
    case 'hall':
      return <Shop />;
    case 'warehouse':
      return <Warehouse />;
    case 'bank-branch':
      return <Bank />;
    case 'fuel-station':
      return <FuelStation />;
    case 'villa':
      return <HouseWithTrees floors={2} />;
    case 'hotel':
      return <HouseWithTrees floors={4} />;
    default: // apartment, office, built property
      return <CityBlock />;
  }
}

/* ---------- The picture at the top of a deed ---------- */

export default function PropertyIllustration({ record }) {
  const { type, description } = record;

  return (
    <svg
      className="property-illustration"
      viewBox="0 0 640 200"
      role="img"
      aria-label={TEXT.deed.illustration(placeName(type))}
    >
      <Sky />
      {type.id === 'land-parcel' ? (
        <Land description={description} />
      ) : (
        <>
          <Ground color="#b8c6cf" />
          <BuiltProperty typeId={type.id} />
        </>
      )}
    </svg>
  );
}
