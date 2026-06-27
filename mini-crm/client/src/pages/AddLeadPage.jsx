import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLeads } from '../hooks/useLeads';
import LeadForm from '../components/leads/LeadForm';
import './LeadFormPage.css';

const AddLeadPage = () => {
  const { createLead } = useLeads();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setLoading(true);
    const res = await createLead(payload);
    setLoading(false);
    if (res.success) navigate(`/leads/${res.lead._id}`);
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm detail-back" onClick={() => navigate('/leads')}
            style={{ paddingLeft: 0, marginBottom: 'var(--space-2)', display: 'block' }}>
            ← Back to leads
          </button>
          <h1 className="page-title">Add new lead</h1>
          <p className="page-subtitle">Manually add a client lead to your pipeline</p>
        </div>
      </div>

      <div className="form-page-card card">
        <LeadForm onSubmit={handleSubmit} loading={loading} submitLabel="Create lead" />
      </div>
    </div>
  );
};

export default AddLeadPage;
