export const SEVERITIES = ['low', 'medium', 'high', 'critical'];

export const STATUSES = [
  { key: 'open', label: 'Open' },
  { key: 'in-progress', label: 'In progress' },
  { key: 'resolved', label: 'Resolved' },
];

export const statusLabel = (key) => STATUSES.find((s) => s.key === key)?.label ?? key;
