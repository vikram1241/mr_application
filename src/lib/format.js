// Money is stored as integer paisa (consistent with the HRMS platform).
export const inr = (paisa) => `₹${((paisa || 0) / 100).toLocaleString('en-IN')}`;

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
