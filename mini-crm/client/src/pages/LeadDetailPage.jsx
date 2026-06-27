import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLeads } from '../hooks/useLeads';
import { useAuth } from '../context/AuthContext';
import StatusBadge, { SourceBadge } from '../components/common/StatusBadge';
import { NoteForm, NotesList } from '../components/notes/Notes';
import ConfirmModal from '../components/common/ConfirmModal';
import { formatDate, formatDateTime, statusOptions } from '../utils/helpers';
import './LeadDetailPage.css';

const Field = ({ label, value }) => (
  <div className="detail-field">
    <span className="detail-field-label">{label}</span>
    <span className="detail-field-value">{value || <span className="detail-empty">—</span>}</span>
  </div>
);

const LeadDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { lead, loading, fetchLead, updateStatus, deleteLead, addNote, deleteNote } = useLeads();

  const [statusLoading, setStatusLoading] = useState(false);
  const [noteLoading, setNoteLoading]     = useState(false);
  const [showDelete, setShowDelete]       = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => { fetchLead(id); }, [id]);

  const handleStatusChange = async (e) => {
    setStatusLoading(true);
    await updateStatus(id, e.target.value);
    setStatusLoading(false);
  };

  const handleAddNote = async (content) => {
    setNoteLoading(true);
    const res = await addNote(id, content);
    setNoteLoading(false);
    return res;
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const res = await deleteLead(id);
    setDeleteLoading(false);
    if (res.success) navigate('/leads', { replace: true });
  };

  if (loading && !lead) {
    return <div className="loading-center"><span className="spinner spinner-lg" /></div>;
  }

  if (!lead) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <div className="empty-state-icon">◈</div>
          <h3>Lead not found</h3>
          <p>This lead may have been deleted.</p>
          <button className="btn btn-secondary" onClick={() => navigate('/leads')}>Back to leads</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-header">
        <div className="detail-title-group">
          <button className="btn btn-ghost btn-sm detail-back" onClick={() => navigate('/leads')}>
            ← Back
          </button>
          <div>
            <h1 className="page-title">{lead.name}</h1>
            <p className="page-subtitle mono">{lead.email}</p>
          </div>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary" onClick={() => navigate(`/leads/${id}/edit`)}>
            Edit lead
          </button>
          {isAdmin && (
            <button className="btn btn-danger" onClick={() => setShowDelete(true)}>
              Delete
            </button>
          )}
        </div>
      </div>

      <div className="detail-layout">
        {/* Left: Info */}
        <div className="detail-left">
          {/* Status card */}
          <div className="card card-sm detail-status-card">
            <div className="detail-status-row">
              <div>
                <p className="detail-field-label">Status</p>
                <StatusBadge status={lead.status} />
              </div>
              <div className="detail-status-select-wrap">
                <select
                  className="form-select detail-status-select"
                  value={lead.status}
                  onChange={handleStatusChange}
                  disabled={statusLoading}
                >
                  {statusOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                {statusLoading && <span className="spinner" style={{ position: 'absolute', right: 32, top: '50%', transform: 'translateY(-50%)' }} />}
              </div>
            </div>
          </div>

          {/* Contact info */}
          <div className="card detail-info-card">
            <h3 className="section-title" style={{ marginBottom: 'var(--space-5)' }}>Contact details</h3>
            <div className="detail-fields">
              <Field label="Full name"   value={lead.name} />
              <Field label="Email"       value={<span className="mono">{lead.email}</span>} />
              <Field label="Phone"       value={lead.phone} />
              <Field label="Company"     value={lead.company} />
              <Field label="Source"      value={<SourceBadge source={lead.source} />} />
              <Field label="Follow-up"   value={formatDate(lead.followUpDate)} />
              <Field label="Created"     value={formatDateTime(lead.createdAt)} />
              <Field label="Last updated" value={formatDateTime(lead.updatedAt)} />
            </div>
          </div>

          {/* Initial message */}
          {lead.message && (
            <div className="card detail-message-card">
              <h3 className="section-title" style={{ marginBottom: 'var(--space-3)' }}>Initial message</h3>
              <p className="detail-message-text">{lead.message}</p>
            </div>
          )}
        </div>

        {/* Right: Notes */}
        <div className="detail-right">
          <div className="card detail-notes-card">
            <h3 className="section-title" style={{ marginBottom: 'var(--space-5)' }}>
              Notes
              <span className="notes-count">{lead.notes?.length || 0}</span>
            </h3>
            <NoteForm onAdd={handleAddNote} loading={noteLoading} />
            <div className="divider" />
            <NotesList notes={lead.notes} leadId={id} onDelete={deleteNote} />
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDelete}
        title="Delete lead?"
        message={`This will permanently remove ${lead.name} and all their notes. This cannot be undone.`}
        confirmLabel="Delete lead"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        loading={deleteLoading}
      />
    </div>
  );
};

export default LeadDetailPage;
