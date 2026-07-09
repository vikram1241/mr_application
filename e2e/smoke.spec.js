import { test, expect } from '@playwright/test';

// Smoke E2E: the demo boots and the role switcher walks every portal.
test.describe('MedRep SFA demo', () => {
  test('loads and defaults to the MR field app', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('MedRep SFA')).toBeVisible();
    await expect(page.getByRole('button', { name: /PUNCH IN/i })).toBeVisible();
  });

  test('switching to Field Manager shows the team dashboard', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Demo role').selectOption('field_manager');
    await expect(page.getByRole('heading', { name: 'Team Dashboard' })).toBeVisible();
    await expect(page.getByText(/Live field status/i)).toBeVisible();
  });

  test('Admin can open masters and switch tabs', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Demo role').selectOption('admin');
    await expect(page.getByRole('heading', { name: 'Master Data' })).toBeVisible();
    await page.getByRole('button', { name: 'Distributors' }).click();
    await expect(page.getByText(/GSTIN/i)).toBeVisible();
  });

  test('RBAC: deep-linking a forbidden route shows not-authorized', async ({ page }) => {
    await page.goto('/');
    // default MR role; navigate to a manager route
    await page.goto('/manager/fraud');
    await expect(page.getByText(/Insufficient permissions/i)).toBeVisible();
  });
});
