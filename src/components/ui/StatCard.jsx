import { Card, CardBody } from './Card.jsx';

export default function StatCard({ label, value, sub, tone = 'default' }) {
  const valueColor = { danger: 'text-danger', success: 'text-success', primary: 'text-primary-700', default: 'text-ink' }[tone];
  return (
    <Card>
      <CardBody className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
        <p className={`mt-1 text-2xl font-bold ${valueColor}`}>{value}</p>
        {sub && <p className="mt-0.5 text-xs text-muted">{sub}</p>}
      </CardBody>
    </Card>
  );
}
