# SFA / MR Application — Architecture, Epics & User Stories (MERN)

An extension to the existing multi-tenant HRMS that adds a **pharma Sales Force
Automation (SFA) / Medical Representative (MR)** product. Designed **only in the
MERN/JavaScript stack**, reusing the HRMS foundation (multi-tenancy, RBAC, auth,
users, documents, attendance concepts).

> Scope note: pharma was previously parked as out-of-scope for the corporate HRMS.
> This document re-introduces it as a **separate SFA product line** that shares
> the same backend platform and tenant model. It does not change corporate-HRMS
> behavior.

Legend for phasing: **P1 = Basic/MVP · P2 = Intermediate · P3 = Advanced.**

---

## 1. Architecture Decisions (ADRs)

### ADR-1 — Clients: React web console + React Native (Expo) field app
- The **manager/admin console** is the existing **React (Vite) SPA** — dashboards,
  approvals, masters, reporting.
- The **MR field app** is **React Native (Expo)** — it needs GPS, camera, offline
  storage, and push notifications that a browser cannot reliably provide. It stays
  in the JS/React ecosystem and consumes the **same Express/MongoDB API**.
- **MVP fallback:** if a single codebase is required first, ship the MR app as an
  **installable PWA** (Geolocation API + IndexedDB + background sync). It covers
  P1/P2 but is weaker on background GPS and store distribution — hence Expo is the
  target for P2+.
- **Decision:** one Node/Express/MongoDB backend; two React front-ends (web SPA +
  Expo). "MERN" is preserved as an end-to-end JS stack.

### ADR-2 — Offline-first sync (outbox + idempotent bulk endpoint)
- Field data (DCR, attendance punches, RCPA, samples, expenses) is **written to a
  local queue first** (SQLite/AsyncStorage on Expo; IndexedDB on PWA), then flushed.
- Every field record carries a **client-generated `clientUuid`** and `capturedAt`.
- Server exposes **idempotent upserts** (`POST /sync/dcr` etc.) keyed on
  `{companyId, clientUuid}` (unique index) so retries never duplicate.
- A **`syncState`** per record (`queued | synced | conflicted`) drives the UI.
- Satisfies US10 (offline caching + auto-sync).

### ADR-3 — Geospatial model (GeoJSON + 2dsphere)
- Locations stored as GeoJSON `Point { type:'Point', coordinates:[lng,lat] }`.
- `2dsphere` indexes on doctor clinic location and DCR capture location.
- Geofence check (US9) via `$geoWithin: { $centerSphere: [[lng,lat], radius/6378100] }`
  or a haversine helper; distance persisted on the DCR for audit.
- **Anti-fraud:** capture accuracy, `isMockLocation` (device flag), and speed
  between consecutive punches; flag improbable jumps. Never trust the client alone.

### ADR-4 — Reuse HRMS multi-tenancy & RBAC
- All SFA collections carry `companyId` and use the existing **`tenantScope`**
  Mongoose plugin (central isolation) — no per-controller filters.
- Extend the RBAC permission catalog with SFA permissions and roles
  (`mr`, `field_manager`, `product_manager`) — see §3. MRs are `User`s with a
  linked `MRProfile`.

### ADR-5 — AI/optimization as a feature-flagged Node service
- P3 AI (route optimization, overdue-visit scoring) begins as **deterministic
  heuristics in a Node worker** (call-frequency norms, recency, potential score) —
  no ML dependency, fully MERN.
- If statistical/ML models are later needed, isolate them behind a **REST boundary**
  (a separate Python microservice) invoked by the Node service; the app never
  imports ML libs directly. Keep it optional and flagged.

### ADR-6 — Background jobs & queues (Agenda/BullMQ)
- Scheduled/async work (sync reconciliation, nightly rollups, notifications, route
  precompute, integration ingestion) runs on a **job queue**.
- **Agenda (MongoDB-backed)** keeps infra minimal (no new datastore); **BullMQ
  (Redis)** if higher throughput/reliability is needed. Decision: start with Agenda;
  add Redis when notification/integration volume grows.

### ADR-7 — Media & CLM content in object storage
- E-detailing assets (PDF/video/HTML5) and receipt/sample photos live in
  **S3-compatible object storage** behind signed URLs + CDN — never in Mongo/GridFS
  for large media. Content is **versioned** with an MLR (medical-legal-regulatory)
  approval state.

### ADR-8 — Push notifications
- **Expo Push / FCM** for reminders (overdue visits, birthdays US17, TP/DCR nudges).
  A `NotificationJob` collection + Agenda scheduler drives sends.

### ADR-9 — Reporting via aggregation + nightly rollups
- Real-time reads use Mongo aggregation; heavy dashboards (coverage %, call average,
  target vs achievement) read **pre-computed daily rollups** (`ReportRollup`) to
  keep queries fast at pan-India scale.

### ADR-10 — India compliance (DPDP Act 2023)
- Doctor/customer PII: capture **consent**, purpose-limit, support erasure/export,
  and audit access. Sample distribution respects **Schedule H/drug sample rules**
  (batch, expiry, quantity caps, doctor acknowledgment).

---

## 2. Domain glossary
DCR (Daily Call Report) · TP (Tour Plan) · RCPA (Retail Chemist Prescription Audit) ·
CLM (Closed-Loop Marketing / e-detailing) · Primary Sales (company→stockist) ·
Secondary Sales (stockist→retailer) · TA/DA (Travel/Daily Allowance) ·
Beat/Beat Plan (planned route of chemists) · Coverage % · Call Average ·
ASM/RSM/ZSM (Area/Regional/Zonal Sales Manager) · MLR (content approval).

---

## 3. Roles & RBAC additions
| Role | Description |
|---|---|
| `mr` | Field medical representative — field app user. |
| `field_manager` | ASM/RSM — approves DCR/TP/expenses, owns a team & territories. |
| `product_manager` | Owns products, CLM content, engagement analytics. |
| (existing) `admin` / `hr` | Master data, org config, cross-module admin. |

New permission examples (added to `config/permissions.js`):
`doctor:manage`, `distributor:manage`, `territory:manage`, `dcr:submit`,
`dcr:approve`, `tp:submit`, `tp:approve`, `order:primary:create`,
`rcpa:submit`, `sample:manage`, `expense:submit`, `expense:approve`,
`clm:manage`, `clm:present`, `route:view`, `secondarysales:import`,
`scheme:approve`. Enforced via the existing `requirePermission` middleware.

---

## PHASE 1 — Basic (MVP)

### Epic P1-A — Master Data & Identity
Foundational pan-India registries, tenant-scoped and consistent.

- **US-1 (given): Unified registry onboarding.** *As an Admin, I want to onboard
  Doctors, Distributors (Stockists), and MRs into one registry so master data stays
  consistent.*
  - AC: Doctor, Distributor, MRProfile models with `companyId`; dedupe on
    phone/registration no.; CSV/XLSX bulk import with per-row error report; audit trail.
- **US-2 (given): Filter Doctor list.** *As an MR, I want to filter doctors by
  specialty and territory so I focus my visits.*
  - AC: indexed filters (specialty, territory, city); text search; pagination;
    only doctors within the MR's assigned territories are visible by default.
- **US-1a (new): Territory & beat setup.** *As an Admin, I want to define territories
  (state→region→area→beat) and assign them to MRs so coverage is structured.*
- **US-1b (new): Product master.** *As a PM, I want a product catalog (brand, SKU,
  division, sample-eligible flag) so DCRs, orders and samples reference real items.*

### Epic P1-B — Field Attendance & Geo-Reporting
- **US-3 (given): GPS Punch In/Out.** *As an MR, I want punch in/out capturing GPS so
  my deployment is visible.*
  - AC: GeoJSON point + accuracy + timestamp; prevents double punch; manager sees
    live status; ties to HRMS attendance where relevant.
- **US-4 (given): Submit DCR.** *As an MR, I want to submit a DCR after a visit with
  contact met + products discussed.*
  - AC: linked doctor, products[], remarks, samples given (P2), capture location;
    one DCR per doctor per day guard; edit window before manager lock.
- **US-5 (given): Manager DCR approval.** *As a Manager, I want a web view to read &
  approve team DCRs.*
  - AC: filter by MR/date/status; bulk approve; reject with reason; productivity
    counters (calls/day, coverage).

### Epic P1-C — Primary Sales Orders
- **US-6 (given): Log primary order.** *As an MR, I want to log distributor orders
  (items + qty) so the warehouse fulfills.*
  - AC: order lines with product+qty+rate; stockist ref; status
    (`draft→submitted→approved→fulfilled`); value auto-computed in paisa.

---

## PHASE 2 — Intermediate (Scale & Efficiency)

### Epic P2-A — Tour Planning (TP) Automation
- **US-7 (given): Submit monthly TP.** *As an MR, I want to submit a monthly tour
  plan of route sequences for pre-approval.*
  - AC: day-wise beat/doctor plan; working-days + holidays aware; submit→pending.
- **US-8 (given): Manager edits & locks TP.** *As a Manager, I want to edit, balance
  and lock an MR's TP.*
  - AC: coverage-vs-norm indicators; lock freezes edits; DCRs validated against the
    approved plan (planned vs unplanned visit flag).

### Epic P2-B — Fraud Prevention & Verification
- **US-9 (given): Geofence DCR.** *As a Manager, I want DCR coordinates matched to the
  doctor's clinic, flagging entries beyond 100 m.*
  - AC: distance computed & stored; configurable radius; flagged list; mock-location
    + improbable-speed flags (ADR-3).
- **US-10 (given): Offline caching + auto-sync.** *As an MR, I want DCRs cached offline
  and auto-synced when connectivity returns.* (ADR-2)
  - AC: queue survives app restart; idempotent sync; conflict surfacing.

### Epic P2-C — RCPA & Sample/Input Inventory
- **US-11 (given): RCPA capture.** *As an MR, I want to log chemist feedback on
  competitor brands a doctor prescribes.*
  - AC: our-brand vs competitor share, units, chemist ref; feeds strategy dashboards.
- **US-12 (given): Sample & input tracking.** *As an MR, I want to track samples/gifts
  given to doctors, auto-deducting from my mobile inventory allotment.*
  - AC: per-MR stock ledger (allotted→issued→balance) with batch/expiry; negative
    balance blocked; doctor acknowledgment (e-sign) for Schedule-H compliance.

### Epic P2-D — Automated Expense Claims (TA/DA)
- **US-13 (given): Auto TA/DA.** *As an MR, I want TA/DA computed from approved-DCR
  distances, with receipt photos, for quick payouts.*
  - AC: distance→TA via slab/grade/city-class; DA per working day; receipt upload;
    approval workflow; export for payroll (ties to HRMS payroll).

---

## PHASE 3 — Advanced (Enterprise & AI)

### Epic P3-A — Interactive E-Detailing (CLM)
- **US-14 (given): Launch e-detailing.** *As an MR, I want interactive PDF/video/HTML5
  presentations inside the app during visits.* (ADR-7)
- **US-15 (given): Slide engagement analytics.** *As a PM, I want per-slide seconds-viewed
  logged to measure brand engagement.*
  - AC: offline-capable content packages; MLR-approved versions only; event stream
    (slide open/close, duration) synced and aggregated.

### Epic P3-B — AI Field Routing & Smart Recommendations
- **US-16 (given): AI route & overdue-visit prediction.** *As an MR, I want optimal
  route plans and alerts for high-value doctors overdue for a visit.* (ADR-5)
  - AC: score = f(potential, recency vs call-norm, TP adherence); route sequencing by
    proximity; explainable "why suggested".
- **US-17 (given): Relationship reminders.** *As an MR, I want push reminders for
  doctor birthdays/anniversaries.* (ADR-8)

### Epic P3-C — Secondary Sales & Commercial Deals
- **US-18 (given): Distributor billing sync.** *As an Admin, I want automated data
  uploads from distributor billing to track secondary movement to retailers.* (ADR-6)
  - AC: staging + mapping + reconciliation; closing-stock & sales statements;
    file (CSV/Excel) and API connectors.
- **US-19 (given): Scheme/deal authorization.** *As a Manager, I want to authorize
  custom deals/bundles/discounts for stockists within national margin targets.*
  - AC: margin guardrails; approval chain; applies to primary orders; audit.

---

## 4. Suggested ADDITIONAL features (from real MR/SFA products)
Not in your list but standard in mature pharma SFA (SANeForce, Ambit, MedSFA,
Cadila/■ internal tools, Salesforce Health Cloud patterns, etc.):

**Field execution & coverage**
- **Beat/Chemist master + beat plan** — retailer registry & planned chemist routes.
- **Coverage norms & call average** — expected calls/doctor/month by class (A/B/C);
  auto coverage% and call-average KPIs.
- **Joint Field Work (JFW)** — manager accompanies MR; JFW report + coaching notes.
- **Unplanned/emergency visit** handling with justification.
- **Day route replay / live tracking** — map trail of the day (with privacy controls).
- **Doctor 360 profile** — potential, patient load, preferred time, past RCPA,
  engagement score, last-visit gap.

**Orders, stock & sales**
- **Closing/opening stock capture** at stockist (in-stock/out-of-stock, SSR).
- **Stock & Sales statement**, expiry/near-expiry & **returns management**.
- **Credit limit & outstanding** checks before order approval.
- **Target vs Achievement** (product/territory/MR) + incentive computation.

**Sampling & compliance**
- **Sample request→approval→dispatch→field-receipt** lifecycle with batch/expiry,
  quantity caps, and **doctor e-signature** on receipt (audit-grade).
- **DPDP consent capture** for doctor data; access audit; data export/erase.
- **Mock-location & device-integrity** detection; tamper-evident geo.

**Content & marketing (CLM)**
- **MLR content approval workflow** (draft→medical/legal review→publish→expire).
- **Content versioning & scheduling**; per-doctor detailing history.
- **Survey/feedback forms** and **campaign management**.

**Analytics & management**
- **Sales hierarchy rollups** (MR→ASM→RSM→ZSM) with drill-down dashboards.
- **SFA compliance score** (TP adherence, DCR on-time %, geofence pass %).
- **Leaderboards / gamification** to drive field behavior.
- **Missed-visit & attrition risk** flags.

**Platform & integrations**
- **WhatsApp / SMS / email** notification channels.
- **ERP/Tally/Marg** connectors for primary billing; distributor DMS integration.
- **Multi-language** field UI; **offline maps**.
- **e-Expense OCR** for receipts; mileage via GPS trail.
- **Holiday/leave integration** with the HRMS (reuse attendance/leave modules).
- **Doctor/HCP engagement CRM** (interactions timeline, next-best-action).

---

## 5. Data model (Mongoose) — key new collections (all `companyId` + tenantScope)
```
Doctor        { companyId, name, specialty, qualification, registrationNo,
                clinics:[{ name, address, location:GeoJSON, phone }],
                territoryId, potentialClass:'A|B|C', consent:{given,at,purpose} }
Distributor   { companyId, name, type:'stockist|retailer', gstin, address,
                location:GeoJSON, creditLimit, outstanding, territoryId }
Territory     { companyId, name, level:'state|region|area|beat', parentId, geo? }
MRProfile     { companyId, userId->User, managerId, territories:[Territory],
                sampleAllotment:[{productId,allotted,balance}] }
Product       { companyId, brand, sku, division, sampleEligible, price }
Attendance*   { ...HRMS + punchIn/out location:GeoJSON, isMock, accuracy }   // field variant
DCR           { companyId, mrId, doctorId, visitDate, products:[], remarks,
                samplesGiven:[{productId,qty,batch}], location:GeoJSON,
                distanceFromClinicM, flags:[], status, clientUuid, syncState }
TourPlan      { companyId, mrId, month, days:[{date, beatId, doctorIds:[]}],
                status:'draft|submitted|approved|locked', coverageStats }
PrimaryOrder  { companyId, mrId, distributorId, lines:[{productId,qty,rate}],
                totalPaisa, schemeId, status }
RCPA          { companyId, mrId, doctorId, chemistId, rows:[{productId|competitor,
                brand, units, isCompetitor}], date }
SampleTxn     { companyId, mrId, productId, type:'issue|return', qty, batch, expiry,
                doctorId?, acknowledgmentSignatureUrl }
ExpenseClaim  { companyId, mrId, date, taPaisa, daPaisa, distanceKm,
                receipts:[fileUrl], status }
CLMContent    { companyId, productId, title, format, version, mlrStatus, assetUrl }
CLMSession    { companyId, mrId, doctorId, contentId, slideEvents:[{slide,seconds}] }
SecondarySale { companyId, distributorId, retailerId, productId, qty, valuePaisa,
                source:'upload|api', period }   // + staging collection for ingestion
Scheme        { companyId, name, type:'discount|bundle', rules, marginGuard, status }
Notification  { companyId, userId, type, payload, scheduledAt, sentAt }
ReportRollup  { companyId, scope, period, metrics{} }   // nightly aggregation
SyncQueue*    (client-side) → server idempotent upsert on {companyId, clientUuid}
```

---

## 6. Recommended build sequence & dependencies
1. **P1-A masters + territory + product** (everything references these).
2. **P1-B attendance/DCR + P1-C primary orders** (core field loop).
3. **P2-A TP** → then **P2-B geofence/offline** (depends on DCR + GPS).
4. **P2-C RCPA + samples**, **P2-D TA/DA** (TA/DA depends on approved-DCR distances).
5. **P3-A CLM** (needs object storage + MLR), **P3-B AI** (needs DCR history),
   **P3-C secondary sales + schemes** (needs integrations + job queue).

## 7. Non-functional requirements
- **Offline & sync** reliability (ADR-2); **battery-aware GPS** sampling.
- **Scale:** pan-India MR count → tenant-scoped indexes, rollups, pagination.
- **Security/Compliance:** DPDP consent + audit; Schedule-H sample rules;
  authorized media/report streaming (reuse HRMS pattern); RBAC everywhere.
- **Performance:** dashboards from `ReportRollup`; geo queries via `2dsphere`.
- **Auditability:** immutable DCR after lock; geo + device evidence retained.

## 8. Risks & mitigations
- **GPS spoofing / false DCRs** → geofence + mock-location + speed checks + JFW audits.
- **Poor rural connectivity** → offline-first is mandatory, not optional (P2-B).
- **Data privacy (doctor PII)** → DPDP consent & access audit from day one.
- **Integration variability** (distributor billing formats) → staging + mapping layer.
- **Mobile scope creep** → PWA MVP, Expo for P2+ once field validation succeeds.
</content>
