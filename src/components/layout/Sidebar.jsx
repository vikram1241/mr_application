import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/cn.js';
import { useSession } from '../../app/SessionContext.jsx';
import { NAV } from '../../config/nav.js';
import { ROLE_LABELS } from '../../config/roles.js';

export default function Sidebar() {
  const { role } = useSession();
  const items = NAV[role] || [];
  return (
    <aside className="hidden w-60 shrink-0 flex-col bg-sidebar text-slate-200 md:flex">
      <div className="px-4 py-4 text-[11px] font-semibold uppercase tracking-wide text-primary-300">
        {ROLE_LABELS[role]} Portal
      </div>
      <nav className="flex-1 space-y-1 px-3 pb-4">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-300 hover:bg-sidebar-hover hover:text-white'
            )}>
            <Icon size={18} className="shrink-0" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
