import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLeads } from '../hooks/useLeads';
import LeadForm from '../components/leads/LeadForm';
import './LeadFormPage.css';

const EditLeadPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lead, fetchLead, updateLead } = useLeads();
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchLead(id); }, [id]);

  const handleSubmit = async (payload) => {
    setLoading(true);
    const res = await updateLead(id, payload);
    setLoading(false);
    if (res.success) navigate(`/leads/${id}`);
  };

  if (!lead) {
    return <div className="loading-center"><span className="spinner spinner-lg" /></div>;
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/leads/${id}`)}
            style={{ paddingLeft: 0, marginBottom: 'var(--space-2)', display: 'block' }}>
            ← Back to lead
          </button>
          <h1 className="page-title">Edit lead</h1>
          <p className="page-subtitle">{lead.name} · {lead.email}</p>
        </div>
      </div>

      <div className="form-page-card card">
        <LeadForm
          initialData={lead}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
};

export default EditLeadPage;
