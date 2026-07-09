import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ChevronRight, Cake, Bot } from 'lucide-react';
import PhoneFrame from '../../components/ui/PhoneFrame.jsx';
import { doctors } from '../../mock/db.js';

// US-3 GPS punch, US-16/17 alerts, today's plan from the tour plan.
export default function MrHome() {
  const [punchedIn, setPunchedIn] = useState(false);
  const [queued] = useState(2);

  const todays = [
    { t: '10:00', label: 'Dr. Mehta', sub: 'Cardiologist' },
    { t: '12:30', label: 'Dr. Rao', sub: 'Pediatrician' },
    { t: '15:00', label: 'Apollo Chemist', sub: 'RCPA' }
  ];

  return (
    <PhoneFrame title="Home" right={<span className="badge-warning text-[10px]">⛅ {queued} queued</span>}>
      <p className="text-sm text-muted">Good morning, Rahul 👋</p>
      <p className="mb-3 text-xs text-muted">Fri 08 Aug · Territory: South Delhi</p>

      <button
        onClick={() => setPunchedIn((v) => !v)}
        className={`flex w-full flex-col items-center gap-1 rounded-2xl py-6 text-white shadow-sm transition ${punchedIn ? 'bg-danger' : 'bg-primary-600 hover:bg-primary-700'}`}
      >
        <MapPin size={26} />
        <span className="text-lg font-bold">{punchedIn ? 'PUNCH OUT' : 'PUNCH IN'}</span>
        <span className="text-xs opacity-90">{punchedIn ? 'On field since 09:12 · GPS locked' : 'Tap to start your day · captures GPS'}</span>
      </button>
      <p className="mb-4 mt-2 text-center text-xs text-muted">Status: {punchedIn ? '🟢 On field' : 'OFF'}</p>

      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Today's plan</p>
      <div className="space-y-2">
        {todays.map((v) => (
          <Link key={v.label} to="/mr/dcr" className="flex items-center justify-between rounded-xl border border-line bg-white p-3">
            <div>
              <p className="text-sm font-medium text-ink">{v.t} · {v.label}</p>
              <p className="text-xs text-muted">{v.sub}</p>
            </div>
            <ChevronRight size={16} className="text-muted" />
          </Link>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <Link to="/mr/notifications" className="flex items-center gap-2 rounded-lg bg-primary-50 p-3 text-sm text-primary-800">
          <Cake size={16} /> Dr. Mehta's birthday today
        </Link>
        <Link to="/mr/notifications" className="flex items-center gap-2 rounded-lg bg-warning-soft p-3 text-sm text-warning">
          <Bot size={16} /> {doctors.filter((d) => d.lastVisitDays > 14).length} high-value doctors overdue
        </Link>
      </div>
    </PhoneFrame>
  );
}
