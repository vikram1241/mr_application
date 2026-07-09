import { useState } from 'react';
import PhoneFrame from '../../components/ui/PhoneFrame.jsx';
import Button from '../../components/ui/Button.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { tourPlan } from '../../mock/db.js';
import { fmtDate } from '../../lib/format.js';

// US-7 monthly tour plan submit.
export default function MrTourPlan() {
  const [status, setStatus] = useState(tourPlan.status);
  return (
    <PhoneFrame title={`Tour Plan · ${tourPlan.month}`} right={<StatusBadge status={status} />}>
      <div className="mb-3 flex items-center justify-between rounded-lg bg-white p-3 text-sm">
        <span className="text-muted">Coverage</span>
        <span className="font-semibold text-primary-700">{tourPlan.coverage}% · {tourPlan.planned}/{tourPlan.workingDays} days</span>
      </div>
      <div className="space-y-2">
        {tourPlan.days.map((d) => (
          <div key={d.date} className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-sm">
            <span className="text-ink">{fmtDate(d.date)}</span>
            <span className="text-muted">{d.beat} · {d.doctors}🩺</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <Button variant="secondary" className="flex-1">Save Draft</Button>
        <Button className="flex-1" onClick={() => setStatus('submitted')} disabled={status === 'submitted'}>
          {status === 'submitted' ? 'Submitted' : 'Submit TP'}
        </Button>
      </div>
    </PhoneFrame>
  );
}
