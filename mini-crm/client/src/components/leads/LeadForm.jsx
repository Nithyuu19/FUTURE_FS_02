import { useState, useEffect } from 'react';
import { statusOptions, sourceOptions } from '../../utils/helpers';
import './LeadForm.css';

const EMPTY = {
  name: '', email: '', phone: '', company: '',
  source: 'manual', status: 'new', followUpDate: '', message: '',
};

const LeadForm = ({ initialData = {}, onSubmit, loading, submitLabel = 'Save Lead' }) => {
  const [form, setForm]     = useState({ ...EMPTY, ...initialData });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length) {
      setForm({
        ...EMPTY,
        ...initialData,
        followUpDate: initialData.followUpDate
          ? initialData.followUpDate.slice(0, 10) : '',
      });
    }
  }, [initialData?.email]);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())  errs.name  = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    // Strip empty strings to null
    const payload = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v === '' ? null : v])
    );
    onSubmit(payload);
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Full name *</label>
          <input className={`form-input ${errors.name ? 'input-error' : ''}`}
            value={form.name} onChange={set('name')} placeholder="Alice Johnson" />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Email address *</label>
          <input className={`form-input ${errors.email ? 'input-error' : ''}`}
            type="email" value={form.email} onChange={set('email')} placeholder="alice@example.com" />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Phone</label>
          <input className="form-input" value={form.phone || ''} onChange={set('phone')} placeholder="+91 98765 43210" />
        </div>

        <div className="form-group">
          <label className="form-label">Company</label>
          <input className="form-input" value={form.company || ''} onChange={set('company')} placeholder="Acme Corp" />
        </div>

        <div className="form-group">
          <label className="form-label">Source</label>
          <select className="form-select" value={form.source} onChange={set('source')}>
            {sourceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={set('status')}>
            {statusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Follow-up date</label>
          <input className="form-input" type="date" value={form.followUpDate || ''}
            onChange={set('followUpDate')} min={new Date().toISOString().slice(0, 10)} />
        </div>
      </div>

      <div className="form-group" style={{ marginTop: 'var(--space-4)' }}>
        <label className="form-label">Initial message / notes</label>
        <textarea className="form-textarea" value={form.message || ''} onChange={set('message')}
          placeholder="Any context from the contact form or initial interaction…" rows={3} />
      </div>

      <div className="lead-form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? <span className="spinner" /> : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default LeadForm;
