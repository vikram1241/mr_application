import PageHeader from '../../components/ui/PageHeader.jsx';
import StatCard from '../../components/ui/StatCard.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { managerStats, mrs } from '../../mock/db.js';

export default function ManagerDashboard() {
  const s = managerStats;
  return (
    <div>
      <PageHeader title="Team Dashboard" subtitle={`North team · ${s.mrs} MRs · ${s.workingToday} working today · ${s.onLeave} on leave`} />
      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Calls today" value={`${s.callsToday}`} sub={`avg target ${s.callAvg}`} tone="primary" />
        <StatCard label="Coverage MTD" value={`${s.coverage}%`} />
        <StatCard label="Geofence fails" value={s.geofenceFails} tone="danger" />
        <StatCard label="On leave" value={s.onLeave} />
      </div>

      <Card>
        <CardBody>
          <h3 className="mb-3 text-base font-semibold text-ink">Live field status</h3>
          <div className="space-y-2">
            {mrs.map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm">
                <div>
                  <span className="font-medium text-ink">{m.name}</span>
                  <span className="ml-2 text-xs text-muted">{m.territory}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted">{m.callsToday} calls · {m.coverage}%</span>
                  <StatusBadge status={m.status === 'active' ? 'active' : 'inactive'} label={m.status === 'active' ? '📍 active' : '⛅ offline'} />
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
