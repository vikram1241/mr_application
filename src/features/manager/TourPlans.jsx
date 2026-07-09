import { useState } from 'react';
import { Lock } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import { tourPlan } from '../../mock/db.js';
import { fmtDate } from '../../lib/format.js';

// US-8 edit, balance and lock an MR's tour plan.
export default function TourPlans() {
  const [status, setStatus] = useState(tourPlan.status);
  const columns = [
    { key: 'date', header: 'Date', render: (r) => fmtDate(r.date) },
    { key: 'beat', header: 'Beat' },
    { key: 'doctors', header: 'Doctors', render: (r) => `${r.doctors}🩺` }
  ];
  return (
    <div>
      <PageHeader
        title={`Tour Plan · ${tourPlan.mr}`}
        subtitle={`${tourPlan.month} · coverage ${tourPlan.coverage}% (target 80%)`}
        actions={<>
          <Button variant="secondary">Auto-balance</Button>
          <Button onClick={() => setStatus('locked')} disabled={status === 'locked'}>
            <Lock size={15} /> {status === 'locked' ? 'Locked' : 'Lock plan'}
          </Button>
        </>}
      />
      <Card className="mb-4"><CardBody className="flex items-center justify-between">
        <span className="text-sm text-muted">Status</span>
        <StatusBadge status={status} label={status === 'locked' ? '🔒 Locked' : status} />
      </CardBody></Card>
      <DataTable columns={columns} rows={tourPlan.days} />
    </div>
  );
}
