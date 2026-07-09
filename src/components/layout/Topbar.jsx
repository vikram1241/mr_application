import { Pill } from 'lucide-react';
import { useSession } from '../../app/SessionContext.jsx';
import { ROLE_LABELS } from '../../config/roles.js';
import RoleSwitcher from './RoleSwitcher.jsx';

export default function Topbar() {
  const { user, role } = useSession();
  return (
    <header className="flex h-14 items-center justify-between bg-sidebar px-4 text-white">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600"><Pill size={18} /></div>
        <div className="leading-tight">
          <p className="text-sm font-bold">MedRep SFA</p>
          <p className="text-[10px] uppercase tracking-wide text-primary-300">Pharma Field Force</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <RoleSwitcher />
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold leading-tight">{user?.name}</p>
          <p className="text-[10px] text-slate-400">{ROLE_LABELS[role]}</p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-xs font-bold">
          {user?.name?.split(' ').map((p) => p[0]).slice(0, 2).join('')}
        </div>
      </div>
    </header>
  );
}
