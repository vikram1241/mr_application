import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { ROLES, roleHasPermission } from '../config/roles.js';
import { identities } from '../mock/db.js';

const SessionContext = createContext(null);

const STORAGE_KEY = 'medrep_role';

/**
 * Demo session — there is no real auth. The current role is held in state (and
 * localStorage) and can be switched from the top bar so reviewers can walk every
 * role's UI. `can(permission)` drives RBAC hiding/guards.
 */
export function SessionProvider({ children, initialRole }) {
  const [role, setRoleState] = useState(() => {
    if (ROLES.includes(initialRole)) return initialRole; // used by tests
    const saved = typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY);
    return ROLES.includes(saved) ? saved : 'mr';
  });

  const setRole = useCallback((next) => {
    if (!ROLES.includes(next)) return;
    setRoleState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  }, []);

  const value = useMemo(() => ({
    role,
    setRole,
    user: identities[role],
    can: (permission) => roleHasPermission(role, permission)
  }), [role, setRole]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within a SessionProvider');
  return ctx;
}
