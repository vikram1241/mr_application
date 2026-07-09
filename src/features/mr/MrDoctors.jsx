import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PhoneFrame from '../../components/ui/PhoneFrame.jsx';
import Button from '../../components/ui/Button.jsx';
import { doctors } from '../../mock/db.js';

// US-2 filter doctors by specialty & territory.
export default function MrDoctors() {
  const navigate = useNavigate();
  const [specialty, setSpecialty] = useState('');
  const specialties = [...new Set(doctors.map((d) => d.specialty))];
  const rows = doctors.filter((d) => !specialty || d.specialty === specialty);

  return (
    <PhoneFrame title="Doctors">
      <select className="input mb-3" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
        <option value="">All specialties</option>
        {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <div className="space-y-2">
        {rows.map((d) => (
          <div key={d.id} className="rounded-xl border border-line bg-white p-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">{d.name}</p>
              <span className="badge-neutral text-[10px]">Class {d.class}</span>
            </div>
            <p className="text-xs text-muted">{d.specialty} · {d.territory}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className={`text-xs ${d.lastVisitDays > 14 ? 'text-danger' : 'text-muted'}`}>
                <MapPin size={11} className="mb-0.5 inline" /> Last visit {d.lastVisitDays}d ago
              </span>
              <Button size="sm" onClick={() => navigate('/mr/dcr')}>Log DCR</Button>
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
