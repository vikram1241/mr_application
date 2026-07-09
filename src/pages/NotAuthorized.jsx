import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useSession } from '../app/SessionContext.jsx';
import { HOME_ROUTE } from '../config/nav.js';
import { ROLE_LABELS } from '../config/roles.js';
import Button from '../components/ui/Button.jsx';

// Shown when the active demo role lacks permission for a deep-linked screen.
export default function NotAuthorized() {
  const navigate = useNavigate();
  const { role } = useSession();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-danger-soft text-danger"><Lock size={30} /></div>
      <h1 className="text-xl font-bold text-ink">Insufficient permissions</h1>
      <p className="mt-1 max-w-md text-sm text-muted">
        The <strong>{ROLE_LABELS[role]}</strong> role can't access this screen. Switch the demo role in the top bar, or return to your portal.
      </p>
      <Button className="mt-5" onClick={() => navigate(HOME_ROUTE[role])}>Go to my portal</Button>
    </div>
  );
}
