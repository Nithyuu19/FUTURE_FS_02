import { useState } from 'react';
import { statusOptions, sourceOptions } from '../../utils/helpers';
import './FilterBar.css';

const FilterBar = ({ onFilter }) => {
  const [search, setSearch]   = useState('');
  const [status, setStatus]   = useState('');
  const [source, setSource]   = useState('');

  const apply = (overrides = {}) => {
    const params = { search, status, source, ...overrides };
    // Strip empty values
    const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== ''));
    onFilter(clean);
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    apply({ search: val });
  };

  const handleStatus = (e) => {
    setStatus(e.target.value);
    apply({ status: e.target.value });
  };

  const handleSource = (e) => {
    setSource(e.target.value);
    apply({ source: e.target.value });
  };

  const handleClear = () => {
    setSearch(''); setStatus(''); setSource('');
    onFilter({});
  };

  const hasFilters = search || status || source;

  return (
    <div className="filter-bar">
      <div className="filter-search-wrap">
        <span className="filter-search-icon">⌕</span>
        <input
          className="form-input filter-search"
          type="text"
          placeholder="Search by name, email or company…"
          value={search}
          onChange={handleSearch}
        />
      </div>

      <select className="form-select filter-select" value={status} onChange={handleStatus}>
        <option value="">All statuses</option>
        {statusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>

      <select className="form-select filter-select" value={source} onChange={handleSource}>
        <option value="">All sources</option>
        {sourceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>

      {hasFilters && (
        <button className="btn btn-ghost btn-sm filter-clear" onClick={handleClear}>
          ✕ Clear
        </button>
      )}
    </div>
  );
};

export default FilterBar;
