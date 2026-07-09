import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import theme from '../theme.js';
import { SessionProvider } from '../app/SessionContext.jsx';

/** Render a tree with all app providers. `role` sets the demo role, `route` the URL. */
export function renderWithProviders(ui, { role = 'mr', route = '/' } = {}) {
  return render(
    <ThemeProvider theme={theme}>
      <SessionProvider initialRole={role}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </SessionProvider>
    </ThemeProvider>
  );
}
