import { NEUTRAL_BAR_COLOR, getGovernorateColor } from '../../constants/colors.js';
import { getSetting } from '../../content/database.js';
import { useIsDarkTheme } from '../../hooks/useIsDarkTheme.js';
import { placeName } from '../../i18n/language.js';
import { t } from '../../i18n/text.js';
import { formatArea, formatNumber } from '../../utils/format.js';
import { countRecords, sumLandArea } from '../../utils/recordTotals.js';
import BarCard from './BarCard.jsx';
import './PortfolioSection.css';

const BIGGEST_ZONES_COUNT = getSetting('portfolio.biggestZonesCount');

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
      <h2>{t('portfolio.title')}</h2>
      <p>{t('portfolio.intro')}</p>
      {portfolio && <BarCards portfolio={portfolio} onSelectBar={onSelectBar} />}
    </section>
  );
}

function BarCards({ portfolio, onSelectBar }) {
  const isDark = useIsDarkTheme();
  const { governorates, districts, types, zones, records } = portfolio;

  const totalRecords = records.length;
  const totalLand = sumLandArea(records);

  const getDistrictName = (zone) => placeName(districts.find((d) => d.id === zone.districtId));
  const showGovernorate = (governorate) => onSelectBar({ governorateId: governorate.id });

  return (
    <div className="portfolio-cards">
      <BarCard
        title={t('portfolio.recordsByGovernorate')}
        items={rankItems(governorates, records, 'governorateId', countRecords)}
        total={totalRecords}
        formatValue={formatNumber}
        getColor={(governorate) => getGovernorateColor(governorate.id, isDark)}
        onSelectItem={showGovernorate}
      />
      <BarCard
        title={t('portfolio.landByGovernorate')}
        items={rankItems(governorates, records, 'governorateId', sumLandArea)}
        total={totalLand}
        formatValue={formatArea}
        getColor={(governorate) => getGovernorateColor(governorate.id, isDark)}
        onSelectItem={showGovernorate}
      />
      <BarCard
        title={t('portfolio.recordsByType')}
        items={rankItems(types, records, 'typeId', countRecords)}
        total={totalRecords}
        formatValue={formatNumber}
        getColor={() => NEUTRAL_BAR_COLOR}
        onSelectItem={(type) => onSelectBar({ typeId: type.id })}
      />
      <BarCard
        title={t('portfolio.biggestZones')}
        items={rankItems(zones, records, 'zoneId', sumLandArea).slice(0, BIGGEST_ZONES_COUNT)}
        total={totalLand}
        formatValue={formatArea}
        getColor={() => NEUTRAL_BAR_COLOR}
        getNameSuffix={(zone) => `${t('units.listSeparator')}${getDistrictName(zone)}`}
        onSelectItem={(zone) => onSelectBar({ zoneId: zone.id, searchText: placeName(zone) })}
      />
    </div>
  );
}
