import './RecordFilters.css';

function SelectFilter({ label, value, options, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function RecordFilters({ portfolio, filters, onChange, onReset }) {
  // Only the districts of the chosen governorate, from A to Z.
  const districtOptions = portfolio.districts
    .filter((d) => !filters.governorateId || d.governorateId === filters.governorateId)
    .sort((a, b) => a.name.localeCompare(b.name));

  function changeGovernorate(governorateId) {
    const district = portfolio.districts.find((d) => d.id === filters.districtId);
    const keepsDistrict = !governorateId || district?.governorateId === governorateId;
    onChange({ governorateId, districtId: keepsDistrict ? filters.districtId : '' });
  }

  return (
    <div className="record-filters">
      <SelectFilter
        label="Governorate"
        value={filters.governorateId}
        options={portfolio.governorates}
        onChange={changeGovernorate}
      />
      <SelectFilter
        label="District"
        value={filters.districtId}
        options={districtOptions}
        onChange={(districtId) => onChange({ districtId })}
      />
      <SelectFilter
        label="Type"
        value={filters.typeId}
        options={portfolio.types}
        onChange={(typeId) => onChange({ typeId })}
      />
      <button className="button button--quiet" onClick={onReset}>
        Reset
      </button>
      <label className="record-filters__search">
        Search
        <input
          type="search"
          placeholder="Zone, parcel, description"
          autoComplete="off"
          value={filters.searchText}
          onChange={(event) => onChange({ searchText: event.target.value, zoneId: '' })}
        />
      </label>
    </div>
  );
}
