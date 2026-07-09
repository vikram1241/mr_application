import { useState } from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';
import PhoneFrame from '../../components/ui/PhoneFrame.jsx';
import Button from '../../components/ui/Button.jsx';
import { products, samples } from '../../mock/db.js';

// US-4 DCR submit, US-9 geofence distance, US-12 sample deduction, US-10 offline queue.
export default function MrDcr() {
  const [picked, setPicked] = useState(['Cardiogen-40']);
  const [sampleQty, setSampleQty] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const distanceM = 42; // mock capture; within 100m radius

  const toggle = (b) => setPicked((p) => (p.includes(b) ? p.filter((x) => x !== b) : [...p, b]));

  if (submitted) {
    return (
      <PhoneFrame title="DCR submitted">
        <div className="flex flex-col items-center py-10 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success"><CheckCircle2 size={34} /></div>
          <p className="font-semibold text-ink">Saved &amp; queued</p>
          <p className="mt-1 text-sm text-muted">⛅ Offline — will auto-sync when connectivity returns (US-10).</p>
          <Button className="mt-5" variant="secondary" onClick={() => setSubmitted(false)}>Log another</Button>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame title="New DCR · Dr. A. Mehta">
      <div className={`mb-3 flex items-center gap-2 rounded-lg p-2 text-xs ${distanceM <= 100 ? 'bg-success-soft text-success' : 'bg-warning-soft text-warning'}`}>
        <MapPin size={14} /> Location captured · Clinic distance {distanceM} m · {distanceM <= 100 ? '🟢 within radius' : '⚠️ outside 100 m'}
      </div>

      <label className="mb-1 block text-xs font-semibold text-muted">Products discussed</label>
      <div className="mb-3 space-y-1">
        {products.map((p) => (
          <label key={p.id} className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm">
            <input type="checkbox" checked={picked.includes(p.brand)} onChange={() => toggle(p.brand)} />
            {p.brand}
          </label>
        ))}
      </div>

      <label className="mb-1 block text-xs font-semibold text-muted">Sample given · Cardiogen-40 (bal {samples[0].balance})</label>
      <input type="number" className="input mb-3" value={sampleQty} onChange={(e) => setSampleQty(e.target.value)} />

      <label className="mb-1 block text-xs font-semibold text-muted">Remarks</label>
      <textarea className="input mb-3" rows={2} placeholder="Discussion summary…" />

      <Button className="w-full" onClick={() => setSubmitted(true)}>Submit DCR</Button>
    </PhoneFrame>
  );
}
