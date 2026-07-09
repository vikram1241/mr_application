import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import { Plus } from 'lucide-react';
import { schemes } from '../../mock/db.js';

const MARGIN_TARGET = 20;

// US-19 scheme/deal setup with national margin guardrails (admin view).
export default function Schemes() {
  const columns = [
    { key: 'name', header: 'Scheme' },
    { key: 'type', header: 'Type' },
    { key: 'rule', header: 'Rule' },
    { key: 'margin', header: 'Margin', render: (r) => (
      <span className={r.margin < MARGIN_TARGET ? 'text-warning' : 'text-success'}>{r.margin}% {r.margin < MARGIN_TARGET ? '⚠️' : ''}</span>
    ) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }
  ];
  return (
    <div>
      <PageHeader title="Schemes" subtitle={`Bundle & discount schemes · guardrail ≥ ${MARGIN_TARGET}% margin`}
        actions={<Button><Plus size={16} /> New scheme</Button>} />
      <DataTable columns={columns} rows={schemes} />
    </div>
  );
}
