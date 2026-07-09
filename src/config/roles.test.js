import { describe, it, expect } from 'vitest';
import { roleHasPermission, isMobileRole, PERMISSIONS } from './roles.js';

describe('RBAC — roleHasPermission', () => {
  it('superadmin has the wildcard (everything)', () => {
    expect(roleHasPermission('superadmin', PERMISSIONS.TENANT_MANAGE)).toBe(true);
    expect(roleHasPermission('superadmin', PERMISSIONS.FIELD_APP)).toBe(true);
  });

  it('MR can use the field app but not manager approvals', () => {
    expect(roleHasPermission('mr', PERMISSIONS.FIELD_APP)).toBe(true);
    expect(roleHasPermission('mr', PERMISSIONS.DCR_APPROVE)).toBe(false);
  });

  it('field manager approves DCR/expenses but cannot manage masters', () => {
    expect(roleHasPermission('field_manager', PERMISSIONS.DCR_APPROVE)).toBe(true);
    expect(roleHasPermission('field_manager', PERMISSIONS.EXPENSE_APPROVE)).toBe(true);
    expect(roleHasPermission('field_manager', PERMISSIONS.MASTER_MANAGE)).toBe(false);
  });

  it('product manager owns CLM but not tenant management', () => {
    expect(roleHasPermission('product_manager', PERMISSIONS.CLM_MANAGE)).toBe(true);
    expect(roleHasPermission('product_manager', PERMISSIONS.TENANT_MANAGE)).toBe(false);
  });

  it('only MR uses the mobile layout', () => {
    expect(isMobileRole('mr')).toBe(true);
    expect(isMobileRole('admin')).toBe(false);
  });
});
