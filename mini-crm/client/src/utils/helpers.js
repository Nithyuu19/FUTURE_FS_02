import { format, formatDistanceToNow, parseISO } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '—';
  try { return format(parseISO(date), 'MMM d, yyyy'); }
  catch { return '—'; }
};

export const formatDateTime = (date) => {
  if (!date) return '—';
  try { return format(parseISO(date), 'MMM d, yyyy · h:mm a'); }
  catch { return '—'; }
};

export const timeAgo = (date) => {
  if (!date) return '—';
  try { return formatDistanceToNow(parseISO(date), { addSuffix: true }); }
  catch { return '—'; }
};

export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

export const getInitials = (name = '') =>
  name.split(' ').slice(0, 2).map((n) => n[0]?.toUpperCase() || '').join('');

export const statusOrder = ['new', 'contacted', 'converted', 'lost'];

export const sourceOptions = [
  { value: 'website',  label: 'Website' },
  { value: 'referral', label: 'Referral' },
  { value: 'social',   label: 'Social Media' },
  { value: 'manual',   label: 'Manual Entry' },
  { value: 'other',    label: 'Other' },
];

export const statusOptions = [
  { value: 'new',       label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'converted', label: 'Converted' },
  { value: 'lost',      label: 'Lost' },
];
