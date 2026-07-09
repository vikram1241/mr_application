// Roles & permission-based RBAC (demo). Mirrors SFA_MR_EPICS.md §3.

export const ROLES = ['superadmin', 'admin', 'field_manager', 'product_manager', 'mr'];

export const ROLE_LABELS = {
  superadmin: 'Super Admin',
  admin: 'Admin',
  field_manager: 'Field Manager (ASM)',
  product_manager: 'Product Manager',
  mr: 'Medical Rep'
};

export const PERMISSIONS = {
  TENANT_MANAGE: 'tenant:manage',
  MASTER_MANAGE: 'master:manage',
  PRODUCT_MANAGE: 'product:manage',
  FIELD_APP: 'field:app', // punch, DCR submit, orders, RCPA, samples, expenses, detailing
  DCR_APPROVE: 'dcr:approve',
  TP_APPROVE: 'tp:approve',
  FRAUD_REVIEW: 'fraud:review',
  EXPENSE_APPROVE: 'expense:approve',
  CLM_MANAGE: 'clm:manage',
  CLM_ANALYTICS: 'clm:analytics',
  AI_INSIGHTS: 'ai:insights',
  SECONDARY_IMPORT: 'secondary:import',
  SCHEME_MANAGE: 'scheme:manage'
};

const P = PERMISSIONS;

export const ROLE_PERMISSIONS = {
  superadmin: ['*'],
  admin: [P.MASTER_MANAGE, P.PRODUCT_MANAGE, P.DCR_APPROVE, P.TP_APPROVE, P.FRAUD_REVIEW,
    P.EXPENSE_APPROVE, P.CLM_MANAGE, P.CLM_ANALYTICS, P.AI_INSIGHTS, P.SECONDARY_IMPORT, P.SCHEME_MANAGE],
  field_manager: [P.DCR_APPROVE, P.TP_APPROVE, P.FRAUD_REVIEW, P.EXPENSE_APPROVE, P.AI_INSIGHTS, P.SCHEME_MANAGE],
  product_manager: [P.PRODUCT_MANAGE, P.CLM_MANAGE, P.CLM_ANALYTICS],
  mr: [P.FIELD_APP]
};

export const roleHasPermission = (role, permission) => {
  const grants = ROLE_PERMISSIONS[role] || [];
  return grants.includes('*') || grants.includes(permission);
};

// MR uses the mobile phone-framed layout; everyone else uses the web console.
export const isMobileRole = (role) => role === 'mr';
