import { useNavigate } from 'react-router-dom';
import { useSession } from '../../app/SessionContext.jsx';
import { ROLES, ROLE_LABELS } from '../../config/roles.js';
import { HOME_ROUTE } from '../../config/nav.js';

// Demo-only: switch the active role to review every portal. Not a real login.
export default function RoleSwitcher() {
  const { role, setRole } = useSession();
  const navigate = useNavigate();

  const onChange = (e) => {
    const next = e.target.value;
    setRole(next);
    navigate(HOME_ROUTE[next]);
  };

  return (
    <label className="flex items-center gap-2 text-xs text-slate-300">
      <span className="hidden sm:inline">Demo role</span>
      <select
        aria-label="Demo role"
        value={role}
        onChange={onChange}
        className="rounded-md border border-white/20 bg-sidebar-hover px-2 py-1 text-xs font-semibold text-white focus:outline-none"
      >
        {ROLES.map((r) => <option key={r} value={r} className="text-ink">{ROLE_LABELS[r]}</option>)}
      </select>
    </label>
  );
}
