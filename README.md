# MedRep SFA — Pharma Field-Force Demo UI

A front-end-only (mock-data) demo of a pharma **Sales Force Automation / Medical
Representative** platform, built with **React + Vite + Tailwind + MUI** in an
**orange & grey** theme. Every role's UI renders with realistic mock data so the
whole design can be reviewed without a backend.

- Product backlog: [SFA_MR_EPICS.md](SFA_MR_EPICS.md)
- Wireframes: [WIREFRAMES_SFA_MR.md](WIREFRAMES_SFA_MR.md)
- Engineering standards: [CLAUDE.md](CLAUDE.md)

## Quick start
```bash
npm install
npm run dev        # http://localhost:5200
```

## Reviewing all roles
There is **no login** — use the **Demo role** switcher in the top bar to walk each
portal:
- **Medical Rep (mr)** — mobile field app (phone frame): punch in/out, doctors,
  DCR, tour plan, field tools (order/RCPA/samples/expense/e-detailing), alerts.
- **Field Manager (ASM)** — team dashboard, DCR approvals, tour-plan lock, fraud
  review, expense approvals, deals, AI insights.
- **Product Manager** — CLM content (MLR states), engagement analytics, products.
- **Admin** — master data (doctors/distributors/MRs), territories, products,
  secondary-sales sync, schemes, CLM.
- **Super Admin** — company (tenant) management.

RBAC is enforced on routes: deep-linking a screen your role can't access shows an
"insufficient permissions" page.

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server (port 5200) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the build |
| `npm run lint` | ESLint |
| `npm test` | Unit/component tests (Vitest, run once) |
| `npm run test:watch` | Vitest watch |
| `npm run coverage` | Coverage report |
| `npm run e2e` | Playwright E2E (run `npm run e2e:install` once first) |

## Notes
- Mock data lives in `src/mock/db.js` — edit it to reshape any screen.
- Money is stored as integer paisa; rendered via `src/lib/format.js`.
- This is a design/demo artifact; wiring to the real API is a later step.
