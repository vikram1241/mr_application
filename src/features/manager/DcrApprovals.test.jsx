import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/renderWithProviders.jsx';
import DcrApprovals from './DcrApprovals.jsx';

describe('DcrApprovals (US-5)', () => {
  it('renders pending DCRs with a geofence flag', () => {
    renderWithProviders(<DcrApprovals />, { role: 'field_manager' });
    expect(screen.getByText(/DCR Approvals/i)).toBeInTheDocument();
    // Dr. Rao's DCR was submitted 610m from the clinic → flagged.
    expect(screen.getByText(/⚠️ 610m/)).toBeInTheDocument();
  });

  it('approving a row marks it done', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DcrApprovals />, { role: 'field_manager' });
    const approveButtons = screen.getAllByTitle('Approve');
    await user.click(approveButtons[0]);
    // At least one row now shows the "done" state.
    expect(screen.getAllByText('done').length).toBeGreaterThan(0);
  });
});
