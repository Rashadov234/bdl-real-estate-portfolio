import { NEUTRAL_BAR_COLOR, getGovernorateColor } from '../../constants/colors.js';
import { useIsDarkTheme } from '../../hooks/useIsDarkTheme.js';
import { formatArea, formatNumber } from '../../utils/format.js';
import { countRecords, sumLandArea } from '../../utils/recordTotals.js';
import BarCard from './BarCard.jsx';
import './PortfolioSection.css';

const BIGGEST_ZONES_COUNT = 8;

/** Adds up the records of each item and sorts the items, largest first. */
function rankItems(items, records, recordKey, getValue) {
  return items
    .map((item) => ({
      ...item,
      value: getValue(records.filter((record) => record[recordKey] === item.id)),
    }))
    .sort((a, b) => b.value - a.value);
}

export default function PortfolioSection({ portfolio, onSelectBar }) {
  return (
    <section id="portfolio">
      <h2>How the portfolio splits</h2>
      <p>
        Four ways to divide the same 1,260 records. Click any bar to see those records in the full
        list.
      </p>
      {portfolio && <BarCards portfolio={portfolio} onSelectBar={onSelectBar} />}
    </section>
  );
}

function BarCards({ portfolio, onSelectBar }) {
  const isDark = useIsDarkTheme();
  const { governorates, districts, types, zones, records } = portfolio;

  const totalRecords = records.length;
  const totalLand = sumLandArea(records);

  const getDistrictName = (zone) => districts.find((d) => d.id === zone.districtId).name;
  const showGovernorate = (governorate) => onSelectBar({ governorateId: governorate.id });

  return (
    <div className="portfolio-cards">
      <BarCard
        title="Records by governorate"
        items={rankItems(governorates, records, 'governorateId', countRecords)}
        total={totalRecords}
        formatValue={formatNumber}
        getColor={(governorate) => getGovernorateColor(governorate.id, isDark)}
        onSelectItem={showGovernorate}
      />
      <BarCard
        title="Land area by governorate"
        items={rankItems(governorates, records, 'governorateId', sumLandArea)}
        total={totalLand}
        formatValue={formatArea}
        getColor={(governorate) => getGovernorateColor(governorate.id, isDark)}
        onSelectItem={showGovernorate}
      />
      <BarCard
        title="Records by type"
        items={rankItems(types, records, 'typeId', countRecords)}
        total={totalRecords}
        formatValue={formatNumber}
        getColor={() => NEUTRAL_BAR_COLOR}
        onSelectItem={(type) => onSelectBar({ typeId: type.id })}
      />
      <BarCard
        title="Eight biggest zones by land area"
        items={rankItems(zones, records, 'zoneId', sumLandArea).slice(0, BIGGEST_ZONES_COUNT)}
        total={totalLand}
        formatValue={formatArea}
        getColor={() => NEUTRAL_BAR_COLOR}
        getNameSuffix={(zone) => `, ${getDistrictName(zone)}`}
        onSelectItem={(zone) => onSelectBar({ zoneId: zone.id, searchText: zone.name })}
      />
    </div>
  );
}
