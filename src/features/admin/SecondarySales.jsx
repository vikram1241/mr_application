import PageHeader from '../../components/ui/PageHeader.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import { Upload, RefreshCw } from 'lucide-react';
import { secondarySales } from '../../mock/db.js';

// US-18 sync distributor billing → track secondary movement to retailers.
export default function SecondarySales() {
  const columns = [
    { key: 'product', header: 'Product' },
    { key: 'units', header: 'Units moved (distributor → retailer)', render: (r) => r.units.toLocaleString('en-IN') }
  ];
  return (
    <div>
      <PageHeader title="Secondary Sales Sync" subtitle="Automated uploads from distributor billing systems" />
      <Card className="mb-4"><CardBody>
        <div className="flex flex-wrap items-center gap-3">
          <Button><Upload size={16} /> Upload billing (.csv/.xlsx)</Button>
          <Button variant="secondary">Configure column mapping</Button>
          <Button variant="secondary"><RefreshCw size={16} /> Reconcile</Button>
        </div>
        <p className="mt-3 text-sm text-muted">
          Last run: <b className="text-ink">{secondarySales.lastRun}</b> · {secondarySales.rows.toLocaleString('en-IN')} rows ·
          <span className="text-warning"> {secondarySales.unmatched} unmatched</span>
        </p>
      </CardBody></Card>
      <DataTable columns={columns} rows={secondarySales.movement} keyField="product" />
    </div>
  );
}
