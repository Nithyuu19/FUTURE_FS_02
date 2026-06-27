import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLeads } from '../hooks/useLeads';
import LeadTable from '../components/leads/LeadTable';
import FilterBar from '../components/leads/FilterBar';
import Pagination from '../components/common/Pagination';
import './LeadsListPage.css';

const LeadsListPage = () => {
  const { leads, pagination, loading, fetchLeads } = useLeads();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const load = useCallback((overrides = {}) => {
    fetchLeads({ ...filters, ...overrides, page: overrides.page ?? page, limit: 15 });
  }, [fetchLeads, filters, page]);

  useEffect(() => { load(); }, []); // initial load

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    fetchLeads({ ...newFilters, page: 1, limit: 15 });
  };

  const handlePage = (newPage) => {
    setPage(newPage);
    fetchLeads({ ...filters, page: newPage, limit: 15 });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-subtitle">
            {pagination.total != null ? `${pagination.total} lead${pagination.total !== 1 ? 's' : ''} total` : 'All leads'}
          </p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>
            + Add lead
          </button>
        </div>
      </div>

      <FilterBar onFilter={handleFilter} />

      <LeadTable leads={leads} loading={loading} />

      <Pagination pagination={pagination} onPageChange={handlePage} />
    </div>
  );
};

export default LeadsListPage;
