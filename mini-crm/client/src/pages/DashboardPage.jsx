import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../hooks/useDashboard';
import { StatCard, StatusBreakdown } from '../components/dashboard/DashboardWidgets';
import StatusBadge, { SourceBadge } from '../components/common/StatusBadge';
import { formatDate } from '../utils/helpers';
import '../components/dashboard/DashboardWidgets.css';
import './DashboardPage.css';

const DashboardPage = () => {
  const { stats, loading, fetchStats } = useDashboard();
  const navigate = useNavigate();

  useEffect(() => { fetchStats(); }, [fetchStats]);

  if (loading && !stats) {
    return <div className="loading-center"><span className="spinner spinner-lg" /></div>;
  }

  const { total = 0, byStatus = {}, bySource = {}, recentLeads = [] } = stats || {};

  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of all your leads and pipeline activity</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>
          + Add lead
        </button>
      </div>

      {/* KPI Cards */}
      <div className="stat-cards-grid">
        <StatCard label="Total leads"  value={total}               color="var(--color-accent)"    icon="◈" />
        <StatCard label="New"          value={byStatus.new}        color="var(--color-new)"        icon="✦" />
        <StatCard label="Contacted"    value={byStatus.contacted}  color="var(--color-contacted)"  icon="◎" />
        <StatCard label="Converted"    value={byStatus.converted}  color="var(--color-converted)"  icon="✔" />
        <StatCard label="Lost"         value={byStatus.lost}       color="var(--color-lost)"       icon="✕" />
      </div>

      {/* Two-column layout */}
      <div className="dashboard-grid">
        {/* Status breakdown */}
        <StatusBreakdown byStatus={byStatus} />

        {/* Source breakdown */}
        <div className="card">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-5)' }}>Leads by source</h3>
          {Object.keys(bySource).length === 0 ? (
            <p style={{ color: 'var(--color-text-3)', fontSize: 'var(--text-sm)' }}>No data yet</p>
          ) : (
            <div className="source-list">
              {Object.entries(bySource)
                .sort(([, a], [, b]) => b - a)
                .map(([src, count]) => (
                  <div key={src} className="source-row">
                    <SourceBadge source={src} />
                    <div className="source-bar-wrap">
                      <div
                        className="source-bar"
                        style={{ width: `${(count / total) * 100}%` }}
                      />
                    </div>
                    <span className="source-count">{count}</span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Leads */}
      <div className="card" style={{ marginTop: 'var(--space-6)' }}>
        <div className="recent-header">
          <h3 className="section-title">Recent leads</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/leads')}>
            View all →
          </button>
        </div>
        {recentLeads.length === 0 ? (
          <div className="empty-state" style={{ padding: 'var(--space-8)' }}>
            <div className="empty-state-icon">◈</div>
            <h3>No leads yet</h3>
            <p>Add your first lead to get started.</p>
          </div>
        ) : (
          <div className="recent-list">
            {recentLeads.map((lead) => (
              <div
                key={lead._id}
                className="recent-item"
                onClick={() => navigate(`/leads/${lead._id}`)}
              >
                <div className="recent-avatar">{lead.name?.[0]?.toUpperCase()}</div>
                <div className="recent-info">
                  <span className="recent-name">{lead.name}</span>
                  <span className="recent-email">{lead.email}</span>
                </div>
                <div className="recent-meta">
                  <SourceBadge source={lead.source} />
                  <StatusBadge status={lead.status} />
                  <span className="recent-date">{formatDate(lead.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
