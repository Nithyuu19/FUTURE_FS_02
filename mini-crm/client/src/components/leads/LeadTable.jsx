import { useNavigate } from 'react-router-dom';
import StatusBadge, { SourceBadge } from '../common/StatusBadge';
import { formatDate } from '../../utils/helpers';
import './LeadTable.css';

const LeadTable = ({ leads, loading }) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="loading-center">
        <span className="spinner spinner-lg" />
      </div>
    );
  }

  if (!leads.length) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">◈</div>
        <h3>No leads found</h3>
        <p>Try adjusting your filters or add a new lead to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Source</th>
            <th>Status</th>
            <th>Follow-up</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id} onClick={() => navigate(`/leads/${lead._id}`)}>
              <td>
                <div className="lead-name-cell">
                  <div className="lead-avatar">{lead.name?.[0]?.toUpperCase()}</div>
                  <span className="lead-name">{lead.name}</span>
                </div>
              </td>
              <td className="lead-email mono">{lead.email}</td>
              <td>{lead.company || <span className="text-muted">—</span>}</td>
              <td><SourceBadge source={lead.source} /></td>
              <td><StatusBadge status={lead.status} /></td>
              <td className={lead.followUpDate ? 'followup-date' : ''}>
                {lead.followUpDate ? formatDate(lead.followUpDate) : <span className="text-muted">—</span>}
              </td>
              <td className="text-muted">{formatDate(lead.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;
