import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import { Plus } from 'lucide-react';
import { clmContent } from '../../mock/db.js';

// US-14 CLM content with MLR (medical-legal-regulatory) approval states.
export default function ClmContent() {
  const columns = [
    { key: 'product', header: 'Product' },
    { key: 'title', header: 'Title' },
    { key: 'format', header: 'Format' },
    { key: 'version', header: 'Version', render: (r) => `v${r.version}` },
    { key: 'mlr', header: 'MLR status', render: (r) => <StatusBadge status={r.mlr} label={r.mlr} /> },
    { key: 'actions', header: '', render: (r) => (
      <div className="flex gap-1">
        <Button size="sm" variant="secondary">Preview</Button>
        {r.mlr === 'in-review' && <Button size="sm">Approve</Button>}
      </div>
    ) }
  ];
  return (
    <div>
      <PageHeader title="CLM Content Library" subtitle="Interactive e-detailing assets · MLR approval workflow"
        actions={<Button><Plus size={16} /> Upload content</Button>} />
      <DataTable columns={columns} rows={clmContent} />
      <p className="mt-3 text-xs text-muted">Approved content only is publishable to the field app (US-14).</p>
    </div>
  );
}
