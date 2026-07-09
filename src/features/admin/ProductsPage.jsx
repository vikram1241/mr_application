import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import { Plus } from 'lucide-react';
import { products } from '../../mock/db.js';
import { inr } from '../../lib/format.js';

// Product master (US-1b) — referenced by DCRs, orders and samples.
export default function ProductsPage() {
  const columns = [
    { key: 'brand', header: 'Brand' },
    { key: 'sku', header: 'SKU' },
    { key: 'division', header: 'Division' },
    { key: 'sampleEligible', header: 'Sample', render: (r) => <StatusBadge status={r.sampleEligible ? 'active' : 'inactive'} label={r.sampleEligible ? 'Eligible' : 'No'} /> },
    { key: 'price', header: 'Price', render: (r) => inr(r.price) }
  ];
  return (
    <div>
      <PageHeader title="Product Master" subtitle="Brands, SKUs and sample eligibility"
        actions={<Button><Plus size={16} /> Add product</Button>} />
      <DataTable columns={columns} rows={products} />
    </div>
  );
}
