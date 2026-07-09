import { useSession } from './SessionContext.jsx';

/**
 * RBAC route guard. Renders children only if the active role holds `can`
 * (a permission string); otherwise renders `fallback`.
 */
export default function RequireAccess({ can, fallback = null, children }) {
  const { can: hasPermission } = useSession();
  return hasPermission(can) ? children : fallback;
}
