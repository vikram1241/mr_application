import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import Button from '../../components/ui/Button.jsx';
import { fraudFlags } from '../../mock/db.js';
import { fmtDate } from '../../lib/format.js';

// US-9 geofence + integrity flags (distance, speed jump, mock GPS).
export default function FraudReview() {
  const columns = [
    { key: 'mr', header: 'MR' },
    { key: 'doctor', header: 'Doctor' },
    { key: 'distanceM', header: 'DCR distance', render: (r) => <span className={r.distanceM > 100 ? 'text-warning' : ''}>{r.distanceM > 100 ? `⚠️ ${r.distanceM}m` : `${r.distanceM}m`}</span> },
    { key: 'speed', header: 'Speed jump', render: (r) => (r.speed ? <span className="text-warning">⚠️ {r.speed} km/h</span> : '—') },
    { key: 'mock', header: 'Mock GPS', render: (r) => (r.mock ? <span className="text-danger">⚠️ Yes</span> : '—') },
    { key: 'date', header: 'Date', render: (r) => fmtDate(r.date) },
    { key: 'actions', header: '', render: () => <div className="flex gap-1"><Button size="sm" variant="secondary">View</Button><Button size="sm" variant="danger">Void</Button></div> }
  ];
  return (
    <div>
      <PageHeader title="Fraud &amp; Integrity Review" subtitle="Radius policy: 100 m · flagged submissions" />
      <DataTable columns={columns} rows={fraudFlags} empty="No flags." />
    </div>
  );
}
