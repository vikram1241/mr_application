import PageHeader from '../../components/ui/PageHeader.jsx';
import StatCard from '../../components/ui/StatCard.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import { engagement } from '../../mock/db.js';

// US-15 per-slide seconds-viewed → brand engagement.
export default function Engagement() {
  const max = Math.max(...engagement.slides);
  return (
    <div>
      <PageHeader title="Brand Engagement" subtitle={`${engagement.product} · Aug 2026`} />
      <div className="mb-5 grid grid-cols-3 gap-4 sm:max-w-lg">
        <StatCard label="Avg detailing time" value={engagement.avgTime} tone="primary" />
        <StatCard label="Sessions" value={engagement.sessions} />
        <StatCard label="Doctors reached" value={engagement.doctorsReached} />
      </div>

      <Card className="mb-4"><CardBody>
        <h3 className="mb-4 text-base font-semibold text-ink">Slide engagement heatmap (avg seconds)</h3>
        <div className="flex items-end gap-3" style={{ height: 160 }}>
          {engagement.slides.map((sec, i) => (
            <div key={i} className="flex flex-1 flex-col items-center justify-end">
              <span className="mb-1 text-xs font-medium text-ink">{sec}s</span>
              <div className="w-full rounded-t bg-primary-500" style={{ height: `${(sec / max) * 120}px` }} />
              <span className="mt-1 text-[11px] text-muted">S{i + 1}</span>
            </div>
          ))}
        </div>
      </CardBody></Card>

      <Card><CardBody>
        <h3 className="mb-3 text-base font-semibold text-ink">Top MRs by engagement</h3>
        {engagement.topMrs.map((m) => (
          <div key={m.name} className="flex justify-between border-b border-line py-2 text-sm last:border-0">
            <span className="text-ink">{m.name}</span><span className="font-medium text-primary-700">{m.time}</span>
          </div>
        ))}
      </CardBody></Card>
    </div>
  );
}
