import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import { schemes } from '../../mock/db.js';

const MARGIN_TARGET = 20;

// US-19 authorize custom deals/schemes within national margin targets.
export default function Deals() {
  const [rows, setRows] = useState(schemes);
  const approve = (id) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: 'active' } : r)));
  const columns = [
    { key: 'name', header: 'Scheme' },
    { key: 'type', header: 'Type' },
    { key: 'rule', header: 'Rule' },
    { key: 'margin', header: 'Margin guard', render: (r) => (
      <span className={r.margin < MARGIN_TARGET ? 'text-warning' : 'text-success'}>{r.margin}% {r.margin < MARGIN_TARGET ? '⚠️' : '🟢'}</span>
    ) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'actions', header: '', render: (r) => (r.status === 'pending' ? <Button size="sm" onClick={() => approve(r.id)}>Approve</Button> : null) }
  ];
  return (
    <div>
      <PageHeader title="Commercial Deals / Schemes" subtitle={`National margin target ≥ ${MARGIN_TARGET}%`} />
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
