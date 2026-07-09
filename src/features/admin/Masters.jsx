import { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';
import { doctors, distributors, mrs } from '../../mock/db.js';
import { inr } from '../../lib/format.js';

const TABS = [
  { key: 'doctors', label: 'Doctors' },
  { key: 'distributors', label: 'Distributors' },
  { key: 'mrs', label: 'MRs' }
];

// US-1 unified master registry (Doctors / Distributors / MRs) with consent (DPDP).
export default function Masters() {
  const [tab, setTab] = useState('doctors');

  const doctorCols = [
    { key: 'name', header: 'Name' },
    { key: 'specialty', header: 'Specialty' },
    { key: 'reg', header: 'Reg. No.' },
    { key: 'territory', header: 'Territory' },
    { key: 'class', header: 'Class' },
    { key: 'consent', header: 'Consent', render: (r) => <StatusBadge status={r.consent ? 'active' : 'warning'} label={r.consent ? '🟢 Yes' : '🟡 —'} /> }
  ];
  const distCols = [
    { key: 'name', header: 'Name' },
    { key: 'type', header: 'Type' },
    { key: 'gstin', header: 'GSTIN' },
    { key: 'territory', header: 'Territory' },
    { key: 'creditLimit', header: 'Credit limit', render: (r) => inr(r.creditLimit) },
    { key: 'outstanding', header: 'Outstanding', render: (r) => inr(r.outstanding) }
  ];
  const mrCols = [
    { key: 'empId', header: 'Emp ID' },
    { key: 'name', header: 'Name' },
    { key: 'territory', header: 'Territory' },
    { key: 'manager', header: 'Manager' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }
  ];
  const config = {
    doctors: { columns: doctorCols, rows: doctors },
    distributors: { columns: distCols, rows: distributors },
    mrs: { columns: mrCols, rows: mrs }
  }[tab];

  return (
    <div>
      <PageHeader title="Master Data" subtitle="Unified pan-India registry — consistent across the org"
        actions={<><Button variant="secondary"><Upload size={16} /> Import XLSX</Button><Button><Plus size={16} /> Add</Button></>} />
      <div className="mb-4 flex gap-1 border-b border-line">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-semibold ${tab === t.key ? 'border-b-2 border-primary-600 text-primary-700' : 'text-muted'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <DataTable columns={config.columns} rows={config.rows} />
    </div>
  );
}
