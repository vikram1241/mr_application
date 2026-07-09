import { useState } from 'react';
import PhoneFrame from '../../components/ui/PhoneFrame.jsx';
import Button from '../../components/ui/Button.jsx';
import { products, samples, distributors, rcpa } from '../../mock/db.js';
import { inr } from '../../lib/format.js';

const TABS = [
  { key: 'order', label: '🧾 Order' },
  { key: 'rcpa', label: '📊 RCPA' },
  { key: 'samples', label: '💊 Samples' },
  { key: 'expense', label: '🚕 Expense' },
  { key: 'detail', label: '🎞️ Detail' }
];

// Field toolbox: Primary order (US-6), RCPA (US-11), Samples (US-12),
// Expenses (US-13), e-Detailing (US-14/15).
export default function MrField() {
  const [tab, setTab] = useState('order');
  const [slide, setSlide] = useState(3);

  return (
    <PhoneFrame title="Field Tools">
      <div className="mb-3 flex gap-1 overflow-x-auto">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${tab === t.key ? 'bg-primary-600 text-white' : 'bg-white text-muted border border-line'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'order' && (
        <div className="space-y-2">
          <select className="input">{distributors.filter((d) => d.type === 'stockist').map((d) => <option key={d.id}>{d.name}</option>)}</select>
          {products.slice(0, 2).map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-sm">
              <span>{p.brand}</span><input type="number" defaultValue={50} className="w-20 rounded border border-line px-2 py-1" />
            </div>
          ))}
          <p className="text-right text-sm font-semibold text-primary-700">Order value {inr(10490000)}</p>
          <Button className="w-full">Submit Order</Button>
        </div>
      )}

      {tab === 'rcpa' && (
        <div className="space-y-2">
          <p className="text-xs text-muted">Apollo Chemist · linked to Dr. Mehta</p>
          {rcpa[0].rows.map((r) => (
            <div key={r.brand} className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-sm">
              <span>{r.brand} {r.competitor && <em className="text-[10px] text-danger">competitor</em>}</span>
              <span className="font-medium">{r.units} u</span>
            </div>
          ))}
          <Button className="w-full">Save RCPA</Button>
        </div>
      )}

      {tab === 'samples' && (
        <div className="space-y-2">
          {samples.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-sm">
              <span>{s.product}</span><span className="text-muted">Allot {s.allotted} · Bal <b className="text-ink">{s.balance}</b></span>
            </div>
          ))}
          <Button variant="secondary" className="w-full">Request replenishment</Button>
        </div>
      )}

      {tab === 'expense' && (
        <div className="space-y-2 text-sm">
          <div className="rounded-lg border border-line bg-white p-3">Auto from DCR distance: <b>32 km</b></div>
          <div className="flex gap-2">
            <div className="flex-1 rounded-lg border border-line bg-white p-3">TA <b>{inr(25600)}</b></div>
            <div className="flex-1 rounded-lg border border-line bg-white p-3">DA <b>{inr(30000)}</b></div>
          </div>
          <Button variant="secondary" className="w-full">📷 Add receipt</Button>
          <Button className="w-full">Submit Claim</Button>
        </div>
      )}

      {tab === 'detail' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Button size="sm" variant="secondary" onClick={() => setSlide((s) => Math.max(1, s - 1))}>◀</Button>
            <span className="text-sm font-medium">Slide {slide} / 8</span>
            <Button size="sm" variant="secondary" onClick={() => setSlide((s) => Math.min(8, s + 1))}>▶</Button>
          </div>
          <div className="flex h-40 items-center justify-center rounded-lg border border-line bg-slate-100 text-sm text-muted">
            Cardiogen-40 · PDF / video / HTML5
          </div>
          <p className="text-center text-xs text-muted">● 00:42 on this slide (engagement logged · US-15)</p>
          <Button className="w-full">End &amp; Sync engagement</Button>
        </div>
      )}
    </PhoneFrame>
  );
}
