import './DashboardWidgets.css';

export const StatCard = ({ label, value, color, icon }) => (
  <div className="stat-card" style={{ '--accent': color }}>
    <div className="stat-card-top">
      <span className="stat-card-icon">{icon}</span>
      <span className="stat-card-value">{value ?? '—'}</span>
    </div>
    <span className="stat-card-label">{label}</span>
    <div className="stat-card-bar" />
  </div>
);

export const StatusBreakdown = ({ byStatus = {} }) => {
  const total = Object.values(byStatus).reduce((a, b) => a + b, 0) || 1;
  const items = [
    { key: 'new',       label: 'New',       color: 'var(--color-new)' },
    { key: 'contacted', label: 'Contacted', color: 'var(--color-contacted)' },
    { key: 'converted', label: 'Converted', color: 'var(--color-converted)' },
    { key: 'lost',      label: 'Lost',      color: 'var(--color-lost)' },
  ];

  return (
    <div className="breakdown-card card">
      <h3 className="section-title" style={{ marginBottom: 'var(--space-5)' }}>Status breakdown</h3>
      <div className="breakdown-bar">
        {items.map(({ key, color }) => {
          const pct = ((byStatus[key] || 0) / total) * 100;
          return pct > 0 ? (
            <div key={key} className="breakdown-segment" style={{ width: `${pct}%`, background: color }} title={`${key}: ${byStatus[key]}`} />
          ) : null;
        })}
      </div>
      <div className="breakdown-legend">
        {items.map(({ key, label, color }) => (
          <div key={key} className="breakdown-legend-item">
            <span className="breakdown-dot" style={{ background: color }} />
            <span className="breakdown-legend-label">{label}</span>
            <span className="breakdown-legend-count">{byStatus[key] || 0}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
