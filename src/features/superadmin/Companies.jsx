import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import { Plus } from 'lucide-react';
import { companies } from '../../mock/db.js';

// Platform-level tenant management with a per-company "SFA enabled" toggle.
export default function Companies() {
  const columns = [
    { key: 'name', header: 'Company' },
    { key: 'code', header: 'Code' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'admins', header: 'Admins' },
    { key: 'sfaEnabled', header: 'SFA enabled', render: (r) => <StatusBadge status={r.sfaEnabled ? 'active' : 'inactive'} label={r.sfaEnabled ? 'Enabled' : 'Off'} /> },
    { key: 'actions', header: '', render: (r) => (
      <div className="flex gap-1">
        <Button size="sm" variant="secondary">Open</Button>
        <Button size="sm" variant="ghost">{r.status === 'suspended' ? 'Restore' : 'Suspend'}</Button>
      </div>
    ) }
  ];
  return (
    <div>
      <PageHeader title="Companies" subtitle="Provision and manage tenants; enable SFA per company"
        actions={<Button><Plus size={16} /> Create company</Button>} />
      <DataTable columns={columns} rows={companies} />
    </div>
  );
}
