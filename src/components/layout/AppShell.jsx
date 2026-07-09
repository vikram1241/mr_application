import { Outlet } from 'react-router-dom';
import { useSession } from '../../app/SessionContext.jsx';
import { isMobileRole } from '../../config/roles.js';
import Topbar from './Topbar.jsx';
import Sidebar from './Sidebar.jsx';

/**
 * Role-aware shell. MR (mobile role) renders its screens inside a phone frame
 * (no sidebar); every other role gets the web console with a sidebar.
 */
export default function AppShell() {
  const { role } = useSession();
  const mobile = isMobileRole(role);

  return (
    <div className="flex min-h-screen flex-col">
      <Topbar />
      <div className="flex flex-1">
        {!mobile && <Sidebar />}
        <main className={mobile ? 'flex-1' : 'flex-1 overflow-x-hidden p-6'}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
