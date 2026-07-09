import { useState } from 'react';
import { Check, X } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { dcrs } from '../../mock/db.js';

// US-5 read & approve team DCRs; US-9 geofence flag surfaced inline.
export default function DcrApprovals() {
  const [rows, setRows] = useState(dcrs);
  const decide = (id, status) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));

  const columns = [
    { key: 'mr', header: 'MR' },
    { key: 'doctor', header: 'Doctor' },
    { key: 'products', header: 'Products', render: (r) => r.products.join(', ') },
    { key: 'geo', header: 'Geo', render: (r) => (
      <span className={r.geo === 'ok' ? 'text-success' : 'text-warning'}>
        {r.geo === 'ok' ? `🟢 ${r.distanceM}m` : `⚠️ ${r.distanceM}m`}
      </span>
    ) },
    { key: 'time', header: 'Time' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'actions', header: '', render: (r) => (
      r.status === 'pending' ? (
        <div className="flex gap-1">
          <button className="btn-ghost p-1.5 text-success" title="Approve" onClick={() => decide(r.id, 'approved')}><Check size={16} /></button>
          <button className="btn-ghost p-1.5 text-danger" title="Reject" onClick={() => decide(r.id, 'rejected')}><X size={16} /></button>
        </div>
      ) : <span className="text-xs text-muted">done</span>
    ) }
  ];

  const pending = rows.filter((r) => r.status === 'pending').length;
  return (
    <div>
      <PageHeader title="DCR Approvals" subtitle={`${pending} pending · productivity: ${rows.length} calls`} />
      <DataTable columns={columns} rows={rows} empty="No DCRs submitted." />
    </div>
  );
}
