import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/cn.js';
import { NAV } from '../../config/nav.js';

/**
 * Renders MR screens inside a phone chrome so the mobile field app can be
 * reviewed on a desktop. Includes the bottom tab bar (MR nav).
 */
export default function PhoneFrame({ title, right, children }) {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-start justify-center bg-surface py-6">
      <div className="w-full max-w-[420px] overflow-hidden rounded-[2rem] border-4 border-slate-800 bg-white shadow-elevated">
        {/* Status bar */}
        <div className="flex items-center justify-between bg-sidebar px-5 py-2 text-xs text-slate-300">
          <span>9:41</span>
          <span className="font-semibold text-white">MedRep</span>
          <span>▲ ● ▮</span>
        </div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="text-sm font-bold text-ink">{title}</h2>
          {right}
        </div>
        {/* Scrollable body */}
        <div className="h-[560px] overflow-y-auto bg-surface p-4">{children}</div>
        {/* Bottom tabs */}
        <nav className="grid grid-cols-5 border-t border-line bg-white">
          {NAV.mr.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => cn('flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium',
                isActive ? 'text-primary-600' : 'text-muted')}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
