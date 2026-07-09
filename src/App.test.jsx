import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './test/renderWithProviders.jsx';
import App from './App.jsx';

describe('App routing + RBAC', () => {
  it('blocks a deep-link the role lacks permission for', () => {
    // MR has no DCR_APPROVE → manager dashboard is denied.
    renderWithProviders(<App />, { role: 'mr', route: '/manager/dashboard' });
    expect(screen.getByText(/Insufficient permissions/i)).toBeInTheDocument();
  });

  it('allows a permitted role to view the screen', () => {
    renderWithProviders(<App />, { role: 'field_manager', route: '/manager/dashboard' });
    // "Team Dashboard" also appears in the sidebar nav — scope to the page heading.
    expect(screen.getByRole('heading', { name: /Team Dashboard/i })).toBeInTheDocument();
  });

  it('renders the MR mobile home for the MR role', () => {
    renderWithProviders(<App />, { role: 'mr', route: '/mr/home' });
    expect(screen.getByText(/PUNCH IN/i)).toBeInTheDocument();
  });
});
