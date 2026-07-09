import { useState } from 'react';
import { Check, X } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { expenses } from '../../mock/db.js';
import { inr, fmtDate } from '../../lib/format.js';

// US-13 auto TA/DA claims with receipts → manager approval.
export default function ExpenseApprovals() {
  const [rows, setRows] = useState(expenses);
  const decide = (id, status) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
  const columns = [
    { key: 'mr', header: 'MR' },
    { key: 'date', header: 'Date', render: (r) => fmtDate(r.date) },
    { key: 'distanceKm', header: 'Distance', render: (r) => `${r.distanceKm} km` },
    { key: 'total', header: 'TA + DA', render: (r) => inr(r.ta + r.da) },
    { key: 'receipts', header: 'Receipts', render: (r) => `📎 ${r.receipts}` },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'actions', header: '', render: (r) => (
      r.status === 'pending' ? (
        <div className="flex gap-1">
          <button className="btn-ghost p-1.5 text-success" onClick={() => decide(r.id, 'approved')}><Check size={16} /></button>
          <button className="btn-ghost p-1.5 text-danger" onClick={() => decide(r.id, 'rejected')}><X size={16} /></button>
        </div>
      ) : <span className="text-xs text-muted">done</span>
    ) }
  ];
  return (
    <div>
      <PageHeader title="Expense Approvals" subtitle="TA/DA auto-computed from approved DCR distances" />
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
