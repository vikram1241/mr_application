import { Compass, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader.jsx';
import StatCard from '../../components/ui/StatCard.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import { aiInsights } from '../../mock/db.js';

// US-16 AI routing + overdue high-value doctor insights.
export default function AiInsights() {
  return (
    <div>
      <PageHeader title="AI Field Insights" subtitle="North team · route optimization & overdue predictions" />
      <div className="mb-5 grid grid-cols-2 gap-4 sm:max-w-md">
        <StatCard label="Overdue high-value" value={aiInsights.overdue} tone="danger" />
        <StatCard label="Suggested reallocations" value={aiInsights.reallocations} tone="primary" />
      </div>
      <Card><CardBody>
        <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-ink"><Compass size={18} className="text-primary-600" /> Recommendations</h3>
        <div className="space-y-2">
          {aiInsights.items.map((it, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-line px-3 py-2.5 text-sm">
              <span className="flex items-center gap-2 text-ink"><ArrowRight size={14} className="text-primary-600" /> {it.text}</span>
              <Button size="sm" variant="secondary">Apply to TP</Button>
            </div>
          ))}
        </div>
      </CardBody></Card>
    </div>
  );
}
