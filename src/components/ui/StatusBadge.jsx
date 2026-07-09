import { cn } from '../../lib/cn.js';

// Maps demo statuses to badge styles; unknown values fall back to neutral.
const MAP = {
  active: 'badge-success', approved: 'badge-success', ok: 'badge-success', paid: 'badge-success',  'in-stock': 'badge-success',
  pending: 'badge-info', submitted: 'badge-info', 'in-review': 'badge-info', draft: 'badge-neutral',
  flag: 'badge-warning', warning: 'badge-warning', probation: 'badge-warning', suspended: 'badge-warning',
  rejected: 'badge-danger', declined: 'badge-danger', locked: 'badge-neutral', inactive: 'badge-neutral'
};

export default function StatusBadge({ status, label }) {
  const key = String(status || '').toLowerCase();
  return <span className={cn(MAP[key] || 'badge-neutral')}>{label || status || '—'}</span>;
}
