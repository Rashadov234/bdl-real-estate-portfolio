import { compareNames, placeName } from "../../i18n/language.js";
import { t } from "../../i18n/text.js";
import "./RecordFilters.css";

function SelectFilter({ label, value, options, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{t("records.all")}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {placeName(option)}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function RecordFilters({
  portfolio,
  filters,
  onChange,
  onReset,
}) {
  // Only the districts of the chosen governorate, in alphabetical order.
  const districtOptions = portfolio.districts
    .filter(
      (d) =>
        !filters.governorateId || d.governorateId === filters.governorateId,
    )
    .sort((a, b) => compareNames(placeName(a), placeName(b)));

  function changeGovernorate(governorateId) {
    const district = portfolio.districts.find(
      (d) => d.id === filters.districtId,
    );
    const keepsDistrict =
      !governorateId || district?.governorateId === governorateId;
    onChange({
      governorateId,
      districtId: keepsDistrict ? filters.districtId : "",
    });
  }

  return (
    <div className="record-filters">
      <SelectFilter
        label={t("records.governorate")}
        value={filters.governorateId}
        options={portfolio.governorates}
        onChange={changeGovernorate}
      />
      <SelectFilter
        label={t("records.district")}
        value={filters.districtId}
        options={districtOptions}
        onChange={(districtId) => onChange({ districtId })}
      />
      <SelectFilter
        label={t("records.type")}
        value={filters.typeId}
        options={portfolio.types}
        onChange={(typeId) => onChange({ typeId })}
      />
      <button className="button button--quiet" onClick={onReset}>
        {t("records.reset")}
      </button>
      <label className="record-filters__search">
        {t("records.search")}
        <input
          type="search"
          placeholder={t("records.searchPlaceholder")}
          autoComplete="off"
          value={filters.searchText}
          onChange={(event) =>
            onChange({ searchText: event.target.value, zoneId: "" })
          }
        />
      </label>
    </div>
  );
}
