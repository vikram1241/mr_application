# CLAUDE.md — MedRep SFA (Demo UI) Engineering Standards

MedRep SFA is a **front-end-only demo** of a pharma Sales Force Automation / MR
platform. It renders every role's UI from **mock data** (no backend) so the design
can be reviewed end-to-end. Product scope lives in [SFA_MR_EPICS.md](SFA_MR_EPICS.md);
screen intent in [WIREFRAMES_SFA_MR.md](WIREFRAMES_SFA_MR.md).

## Stack
- **React 19 + Vite**, **Tailwind CSS** (utility styling) + **MUI** (complex widgets),
  **react-router-dom v6**, **lucide-react** icons.
- **Vitest + React Testing Library** (unit/component), **Playwright** (E2E).
- No Redux — demo state is local component state + a small `SessionContext`.

## Theme (orange + grey) — single source of truth
- Tailwind tokens in `tailwind.config.js`: `primary` = orange (`#EA580C` brand),
  `sidebar/ink/muted/surface/line` = grey scale. Success/warning/danger/info kept.
- MUI palette in `src/theme.js` mirrors those tokens.
- **Never hardcode hex in components.** Use tokens (`bg-primary-600`, `text-ink`,
  `border-line`) or the reusable `.btn-*` / `.badge-*` classes in `src/index.css`.

## Folder structure
```
src/
  app/           SessionContext (mock auth/role), RequireAccess (RBAC guard)
  components/
    ui/          Reusable kit: Button, Card, PageHeader, DataTable, StatCard,
                 StatusBadge, EmptyState, PhoneFrame
    layout/      AppShell, Sidebar, Topbar, RoleSwitcher
  config/        roles.js (RBAC), nav.js (per-role nav + landing routes)
  features/<role>/  Page components grouped by role (mr/manager/pm/admin/superadmin)
  lib/           cn (classnames), format (inr/date)
  mock/          db.js — the single mock dataset
  pages/         Cross-cutting pages (NotAuthorized)
  test/          setup + renderWithProviders helper
e2e/             Playwright specs
```

## Conventions
- **One component per file**, default export for pages, named exports for kits.
- **Pages are presentational**: read from `src/mock/db.js`, hold only view state
  (filters, form drafts, optimistic toggles). No data fetching.
- **RBAC everywhere**: routes are wrapped by `RequireAccess` with a permission from
  `config/roles.js`; hide actions a role lacks. Add new permissions to the catalog,
  never role-name checks in components.
- **Money** is integer paisa; render with `lib/format.inr`. Dates via `fmtDate`.
- **Annotate** each feature page with the User Story it implements (`// US-N ...`).
- **Mobile role (MR)** renders inside `PhoneFrame` with bottom-tab nav; all other
  roles use the web `AppShell` + `Sidebar`.
- **Accessibility**: label interactive controls (`aria-label`), use semantic
  buttons/links, keep color contrast on the orange/grey palette.
- **Comments** explain *why*, not *what*; match the terse house style.

## Adding a feature/page
1. Add mock data to `src/mock/db.js`.
2. Create `src/features/<role>/MyPage.jsx` using the UI kit.
3. Add a nav entry in `config/nav.js` and a guarded route in `App.jsx`.
4. Add a Vitest component test + extend the Playwright smoke if it's a key flow.

## Testing standards
- **Unit/component (Vitest + RTL):** colocate as `*.test.jsx` next to the source.
  Render via `test/renderWithProviders` (wraps Theme + Session + Router). Test
  behavior (what the user sees/does), not implementation. Pure logic (e.g. RBAC)
  gets plain unit tests. Target ≥ 80% on `config/`, `app/`, `lib/`.
- **E2E (Playwright):** specs in `e2e/`, driven through the UI (role switcher,
  clicks). Cover the golden path per role + at least one RBAC-denied case.
- Commands: `npm test` (unit run), `npm run coverage`, `npm run e2e`
  (`npm run e2e:install` once to fetch browsers).

## Definition of Done
- Renders for its role with mock data; guarded by the right permission.
- Uses theme tokens + the UI kit (no bespoke hex, no ad-hoc table markup).
- Has a component test; key flows covered by E2E.
- `npm run lint` and `npm test` pass; `npm run build` succeeds.
