import { useState, useCallback } from 'react';
import api from '../api/axiosInstance';
import toast from 'react-hot-toast';

export const useLeads = () => {
  const [leads, setLeads]       = useState([]);
  const [lead, setLead]         = useState(null);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading]   = useState(false);

  const fetchLeads = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await api.get('/leads', { params });
      setLeads(data.leads);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLead = useCallback(async (id) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/leads/${id}`);
      setLead(data.lead);
      return data.lead;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lead not found');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createLead = useCallback(async (payload) => {
    try {
      const { data } = await api.post('/leads', payload);
      toast.success('Lead created');
      return { success: true, lead: data.lead };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create lead';
      toast.error(msg);
      return { success: false, message: msg };
    }
  }, []);

  const updateLead = useCallback(async (id, payload) => {
    try {
      const { data } = await api.put(`/leads/${id}`, payload);
      toast.success('Lead updated');
      return { success: true, lead: data.lead };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update lead';
      toast.error(msg);
      return { success: false, message: msg };
    }
  }, []);

  const updateStatus = useCallback(async (id, status) => {
    try {
      const { data } = await api.patch(`/leads/${id}/status`, { status });
      setLead((prev) => prev ? { ...prev, status: data.lead.status } : prev);
      toast.success(`Status updated to "${status}"`);
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
      return { success: false };
    }
  }, []);

  const deleteLead = useCallback(async (id) => {
    try {
      await api.delete(`/leads/${id}`);
      toast.success('Lead deleted');
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete lead');
      return { success: false };
    }
  }, []);

  const addNote = useCallback(async (leadId, content) => {
    try {
      const { data } = await api.post(`/leads/${leadId}/notes`, { content });
      setLead((prev) => prev ? { ...prev, notes: data.notes } : prev);
      toast.success('Note added');
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add note');
      return { success: false };
    }
  }, []);

  const deleteNote = useCallback(async (leadId, noteId) => {
    try {
      const { data } = await api.delete(`/leads/${leadId}/notes/${noteId}`);
      setLead((prev) => prev ? { ...prev, notes: data.notes } : prev);
      toast.success('Note deleted');
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete note');
      return { success: false };
    }
  }, []);

  return {
    leads, lead, pagination, loading,
    fetchLeads, fetchLead, createLead, updateLead,
    updateStatus, deleteLead, addNote, deleteNote,
  };
};
