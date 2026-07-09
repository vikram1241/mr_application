# SFA / MR APPLICATION — WIREFRAMES (RBAC + Role-Specific)

Companion to [SFA_MR_EPICS.md](SFA_MR_EPICS.md). Low-fidelity ASCII wireframes,
organized **by role** (RBAC). The **MR field app** is a mobile client (React
Native/Expo) — drawn as phone frames; **Manager / Product Manager / Admin /
Superadmin** consoles are web — drawn as wide frames. Each screen is annotated
with the User Story (US#) it serves.

Legend: `[Button]` · `( )` radio · `[x]` checkbox · `▾` dropdown · `🟢/🟡/🔴` status ·
`🔒` locked · `⚠️` flag · `📍` GPS · `⛅` offline.

---

## 0. RBAC — Screen × Role access matrix
```
Screen / Capability                         | superadmin | admin | field_manager | product_manager | mr
--------------------------------------------+------------+-------+---------------+-----------------+-----
Tenant (company) management                 |    ✅      |  —    |     —         |      —          | —
Masters: Doctor/Distributor/Territory       |    —       |  ✅   |   view        |      —          | view(own terr.)
Masters: Product & CLM content              |    —       |  ✅   |   view        |      ✅         | view
Field app: Punch In/Out (GPS)               |    —       |  —    |     —         |      —          | ✅
Field app: DCR submit                       |    —       |  —    |     —         |      —          | ✅
DCR approve / productivity                  |    —       |  ✅   |     ✅        |      —          | —
Tour Plan submit                            |    —       |  —    |     —         |      —          | ✅
Tour Plan edit / lock                       |    —       |  ✅   |     ✅        |      —          | —
Geofence fraud review                       |    —       |  ✅   |     ✅        |      —          | —
Primary sales order (create)                |    —       |  —    |   view        |      —          | ✅
RCPA / Samples (field)                      |    —       |  —    |   view        |      —          | ✅
Expense claim submit                        |    —       |  —    |     —         |      —          | ✅
Expense approve                             |    —       |  ✅   |     ✅        |      —          | —
e-Detailing present                         |    —       |  —    |     —         |      —          | ✅
CLM content mgmt + MLR + engagement         |    —       |  ✅   |   view        |      ✅         | —
AI route / overdue insights                 |    —       |  view |   view        |      —          | ✅
Secondary sales import                      |    —       |  ✅   |   view        |      —          | —
Scheme / deal authorization                 |    —       |  ✅   |     ✅        |      —          | —
```
> Enforced server-side via `requirePermission(...)`; the UI hides/disables what a
> role lacks. "view(own terr.)" = tenant + territory scoped.

---

# A. MR — Mobile Field App (role: `mr`)

Bottom-tab navigation on every screen:
`[🏠 Home] [🗓️ Plan] [📝 DCR] [💊 Field] [👤 Me]`

## A1. Home / Punch In-Out  (US-3)
```
+--------------------------------+
| ⛅ Offline · 2 queued   MR App  |   <- sync banner (US-10) when offline
+--------------------------------+
|  Good morning, Rahul 👋         |
|  Fri 08 Aug · Territory: S.Delhi|
|                                 |
|  +---------------------------+  |
|  |        📍 PUNCH IN        |  |   captures GPS lat/lng + accuracy
|  |   (tap to start your day) |  |
|  +---------------------------+  |
|  Last punch: — · Status: OFF    |
|                                 |
|  Today's Plan (from TP)         |
|  • Dr. Mehta (10:00) Cardio  ▸  |
|  • Dr. Rao (12:30) Pediatric ▸  |
|  • Apollo Chemist (RCPA)     ▸  |
|                                 |
|  🔔 Dr. Mehta's birthday today  |   (US-17)
|  🤖 2 high-value doctors overdue|   (US-16)
+--------------------------------+
| [🏠] [🗓️] [📝] [💊] [👤]        |
+--------------------------------+
```

## A2. Doctor Master — filter & pick  (US-2, US-1)
```
+--------------------------------+
|  ← Doctors            🔍        |
+--------------------------------+
|  Specialty [ Cardiologist ▾ ]  |
|  Territory [ South Delhi   ▾ ]  |
|  Class     [ A ▾ ]  [ Nearby ] |
+--------------------------------+
|  Dr. A. Mehta   Cardio · A  📍0.2km
|    Last visit 9d ago  [Log DCR]|
|  Dr. S. Rao     Pediatric · B  |
|    Last visit 3d ago  [Log DCR]|
|  Dr. K. Iyer    Cardio · A ⚠️  |
|    Overdue 21d        [Log DCR]|
+--------------------------------+
| [🏠] [🗓️] [📝] [💊] [👤]        |
+--------------------------------+
```

## A3. Daily Call Report (DCR)  (US-4, US-9, US-12)
```
+--------------------------------+
|  ← New DCR · Dr. A. Mehta      |
+--------------------------------+
|  📍 Location captured          |
|  Clinic distance: 42 m  🟢 OK  |   (US-9 geofence; ⚠️ red if >100m)
|                                 |
|  Contact met [ Dr. A. Mehta ▾ ]|
|  Products discussed             |
|   [x] Cardiogen-40  [x] Lipex   |
|   [ ] Neurocalm                 |
|  Samples given                  |   (US-12 deducts from my stock)
|   Cardiogen-40  [ 5 ] (bal 45)  |
|  Remarks [___________________]  |
|                                 |
|  Doctor sample sign  [✍️ Capture]|
|  [ Save Draft ]   [ Submit DCR ]|
+--------------------------------+
```
Offline: `Submit` → queued locally, chip shows `⛅ Queued`, auto-syncs (US-10).

## A4. Tour Plan (monthly)  (US-7)
```
+--------------------------------+
|  ← Tour Plan · Aug 2026   🔒?  |
+--------------------------------+
|  Status: Draft   Coverage 62%  |
|  +----------------------------+ |
|  | Mon 04 | S.Delhi beat | 6🩺| |
|  | Tue 05 | Noida beat   | 5🩺| |
|  | Wed 06 | [+ add beat]       | |
|  +----------------------------+ |
|  Working days 24 · Planned 18  |
|  [ Save Draft ]  [ Submit TP ] |
+--------------------------------+
```
Once manager locks: header shows `🔒 Locked`, edits disabled.

## A5. Field toolbox (💊 tab): Primary Order · RCPA · Samples · Expenses · e-Detail
```
+--------------------------------+
|  Field Tools                   |
|  [🧾 Primary Order]  (US-6)     |
|  [📊 RCPA Audit]     (US-11)    |
|  [💊 My Samples]     (US-12)    |
|  [🚕 Expense Claim]  (US-13)    |
|  [🎞️ e-Detailing]    (US-14)    |
+--------------------------------+
```
### A5a. Primary Sales Order (US-6)
```
| ← Primary Order                |
| Stockist [ MedPlus Dist. ▾ ]   |
| + Cardiogen-40  Qty[ 100 ]     |
| + Lipex         Qty[  50 ]     |
| Order value ₹ 84,900           |
| [ Submit Order ]               |
```
### A5b. RCPA (US-11)
```
| ← RCPA · Apollo Chemist        |
| Our brand   Cardiogen  [30] u  |
| Competitor  Telma      [45] u  |
| Competitor  Amlong     [20] u  |
| Doctor linked [ Dr. Mehta ▾ ]  |
| [ Save RCPA ]                  |
```
### A5c. My Samples ledger (US-12)
```
| ← My Samples                   |
| Cardiogen-40  Allot 50 · Bal 45|
| Lipex         Allot 30 · Bal 30|
| [ Request replenishment ]      |
```
### A5d. Expense Claim (US-13)
```
| ← Expenses · 08 Aug            |
| Auto from DCR distance: 32 km  |
| TA ₹ 256  · DA ₹ 300           |
| Receipts [📷 Add]  [receipt.jpg]|
| [ Submit Claim ]               |
```
### A5e. e-Detailing (US-14, US-15)
```
| ← Detailing · Cardiogen        |
| ◀   [ slide 3 / 8 ]   ▶        |
|  (PDF / video / HTML5 canvas)  |
| ● 00:42 on this slide          |  <- per-slide seconds logged (US-15)
| [ End & Sync engagement ]      |
```

## A6. Notifications  (US-16, US-17)
```
+--------------------------------+
|  🔔 Notifications              |
|  🎂 Dr. Mehta — birthday today |
|  💍 Dr. Rao — anniversary Sun  |
|  ⚠️ Dr. Iyer overdue (21d)     |
|  🤖 Suggested route ready ▸    |
+--------------------------------+
```

---

# B. FIELD MANAGER Console (ASM/RSM · role: `field_manager`)

Sidebar: `📊 Team Dashboard · ✅ DCR Approvals · 🗓️ Tour Plans · ⚠️ Fraud Review ·
🚕 Expense Approvals · 🤝 Deals · 🧭 AI Insights`

## B1. Team Dashboard
```
+-----------------------------------------------------------------------------+
| SFA · Field Manager (North)          🔍 Search        👤 Me (ASM) [Logout]  |
+---------------------+-------------------------------------------------------+
| 📊 Team Dashboard   | Team: 8 MRs · Working today: 6 · On leave: 1          |
| ✅ DCR Approvals(12)| +---------------+ +---------------+ +---------------+  |
| 🗓️ Tour Plans       | | Calls today   | | Coverage MTD  | | Geofence fails|  |
| ⚠️ Fraud Review (3) | | 46 / 60 avg   | | 71%           | | 3 ⚠️          |  |
| 🚕 Expense Approvals | +---------------+ +---------------+ +---------------+  |
| 🤝 Deals            | Live field status (map/list)                          |
| 🧭 AI Insights      |  • Rahul  📍active  S.Delhi  · 4 calls                 |
|                     |  • Amit   📍active  Noida    · 3 calls                 |
| 🚪 Logout           |  • Neha   ⛅ offline last 40m · 2 calls (2 queued)     |
+---------------------+-------------------------------------------------------+
```

## B2. DCR Approvals  (US-5)
```
+-----------------------------------------------------------------------------+
| DCR Approvals                          Date [ 08 Aug ▾ ]  MR [ All ▾ ]      |
+-----------------------------------------------------------------------------+
| [x] MR      | Doctor      | Products      | Dist. | Geo   | Time  | Action  |
+-------------+-------------+---------------+-------+-------+-------+---------+
| [x] Rahul   | Dr. Mehta   | Cardiogen,Lipex| 42m  | 🟢    | 10:04 | ✅ ❌   |
| [x] Rahul   | Dr. Rao     | Neurocalm      | 610m | ⚠️180m| 12:36 | ✅ ❌   |
| [ ] Amit    | Dr. Iyer    | Cardiogen      | 30m  | 🟢    | 11:10 | ✅ ❌   |
+-----------------------------------------------------------------------------+
| [✅ Approve selected]  [❌ Reject with reason]     Productivity: 46 calls    |
+-----------------------------------------------------------------------------+
```

## B3. Tour Plan editor & lock  (US-8)
```
+-----------------------------------------------------------------------------+
| Tour Plan · Rahul Kumar · Aug 2026            Coverage 62% ⚠️ (target 80%)  |
+-----------------------------------------------------------------------------+
| Week | Mon        | Tue        | Wed        | Thu        | Fri        |      |
+------+------------+------------+------------+------------+------------+      |
| W1   | S.Delhi 6  | Noida 5    | [+ balance]| Gurgaon 5  | S.Delhi 4  |      |
| W2   | ...        | ...        | ...        | ...        | ...        |      |
+-----------------------------------------------------------------------------+
| [ Auto-balance ]   [ 💾 Save edits ]   [ 🔒 Lock Plan ]                     |
+-----------------------------------------------------------------------------+
```

## B4. Fraud Review  (US-9)
```
+-----------------------------------------------------------------------------+
| Geofence & Integrity Flags                     Radius policy: [ 100 m ▾ ]   |
+-----------------------------------------------------------------------------+
| MR    | Doctor    | DCR dist | Speed jump | Mock GPS | Date  | Action       |
+-------+-----------+----------+------------+----------+-------+--------------+
| Rahul | Dr. Rao   | ⚠️ 180m  | —          | —        | 08Aug | [View][Void] |
| Neha  | Dr. Sen   | 55m      | ⚠️ 140km/h | —        | 08Aug | [View][Void] |
| Amit  | Dr. Das   | 60m      | —          | ⚠️ Yes   | 07Aug | [View][Void] |
+-----------------------------------------------------------------------------+
```

## B5. Expense Approvals (US-13) · B6. Deals (US-19)
```
+---------------------------------+   +--------------------------------------+
| Expense Approvals               |   | Commercial Deals / Schemes           |
+---------------------------------+   +--------------------------------------+
| MR    | Date | TA+DA | Rcpt |Act|   | Stockist   | Scheme      | Margin |Act|
| Rahul | 08Aug| ₹556  | 📎   |✅❌|   | MedPlus    | 10+1 bundle | 22% 🟢 |✅❌|
| Amit  | 08Aug| ₹430  | 📎   |✅❌|   | ApolloDist | 8% flat disc| 17% ⚠️ |✅❌|
+---------------------------------+   | (⚠️ below national margin target)    |
                                      +--------------------------------------+
```

## B7. AI Insights (view)  (US-16)
```
+-----------------------------------------------------------------------------+
| 🧭 AI Field Insights · North team                                           |
| Overdue high-value doctors: 7   |  Suggested reallocations: 3               |
| • Dr. Iyer (A) overdue 21d → assign Rahul (nearest, 0.8km)   [Apply to TP]  |
| • Beat "Noida-2" under-covered 40% → +1 visit/wk             [Apply to TP]  |
+-----------------------------------------------------------------------------+
```

---

# C. PRODUCT MANAGER Console (role: `product_manager`)

## C1. CLM Content Library + MLR approval  (US-14)
```
+-----------------------------------------------------------------------------+
| CLM Content · Cardiogen                          [+ Upload content]         |
+-----------------------------------------------------------------------------+
| Title              | Format | Version | MLR Status     | Actions            |
+--------------------+--------+---------+----------------+--------------------+
| Efficacy deck      | PDF    | v3      | 🟢 Approved    | [Preview][Retire]  |
| MOA animation      | Video  | v2      | 🟡 In review   | [Preview][Approve*]|
| Dosage HTML5       | HTML5  | v1      | 🔴 Rejected    | [Preview][Edit]    |
+-----------------------------------------------------------------------------+
| * requires medical + legal sign-off before Publish                          |
+-----------------------------------------------------------------------------+
```

## C2. Engagement Analytics  (US-15)
```
+-----------------------------------------------------------------------------+
| Brand Engagement · Cardiogen · Aug 2026                                     |
| Avg detailing time 3m12s · Sessions 214 · Doctors reached 138               |
| Slide heatmap (avg seconds):                                                |
|   S1 ██ 8s   S2 ████ 22s   S3 ███████ 42s ← hotspot   S4 ██ 9s              |
|   S5 █ 4s    S6 ███ 15s    S7 █ 3s        S8 ██ 7s                          |
| Top MRs by engagement: Rahul (4m01s) · Amit (3m40s)                         |
+-----------------------------------------------------------------------------+
```

---

# D. ADMIN Console (role: `admin`)

Sidebar adds under HRMS admin: `🩺 Doctors · 🏭 Distributors · 🗺️ Territories ·
📦 Products · 🔗 Secondary Sales · 🤝 Schemes`

## D1. Unified Master Registry  (US-1)
```
+-----------------------------------------------------------------------------+
| Master Data                        [ Doctors | Distributors | MRs ]  tabs   |
+-----------------------------------------------------------------------------+
| 🔍 [ search ]   Territory [ ▾ ]   Specialty [ ▾ ]   [+ Add] [📁 Import XLSX] |
+-----------------------------------------------------------------------------+
| Name        | Specialty  | Reg. No.  | Territory  | Clinic 📍 | Consent |Act |
+-------------+------------+-----------+------------+-----------+---------+----+
| Dr. Mehta   | Cardiology | MH-99231  | S.Delhi    | set 📍    | 🟢 Yes  |📝🗑️|
| Dr. Rao     | Pediatrics | DL-40112  | Noida      | set 📍    | 🟡 —    |📝🗑️|
+-----------------------------------------------------------------------------+
```
Distributors tab adds GSTIN, credit limit, outstanding; MRs tab links User + territories.

## D2. Territory tree  (US-1a)
```
+-------------------------------------+
| Territories            [+ Add node] |
| ▾ India                             |
|   ▾ North (region)                  |
|     ▾ Delhi (area)                  |
|       • S.Delhi beat  → Rahul       |
|       • Noida beat    → Amit        |
|   ▸ South (region)                  |
+-------------------------------------+
```

## D3. Secondary Sales Import  (US-18)
```
+-----------------------------------------------------------------------------+
| Secondary Sales Sync                                                        |
| Source: (•) File upload  ( ) API connector                                  |
| [ ⬆️ Upload distributor billing .csv/.xlsx ]   Map columns → [ Configure ]  |
| Last run: 07 Aug · 1,204 rows · 3 unmatched → [ Reconcile ]                 |
| Product movement: Cardiogen 4,320 u · Lipex 2,110 u (distributor→retailer)  |
+-----------------------------------------------------------------------------+
```

## D4. Scheme / Deal setup  (US-19)
```
+-----------------------------------------------------------------------------+
| Schemes                                        [+ New scheme]               |
| Name        | Type      | Rule            | Margin guard | Status | Actions |
| 10+1 bundle | bundle    | buy10 get1 free | ≥ 20%        | 🟢     | [Edit]  |
| Festive 8%  | discount  | 8% on ≥₹50k     | ≥ 15% ⚠️     | Pending| [Approve|
+-----------------------------------------------------------------------------+
```

---

# E. SUPERADMIN (role: `superadmin`)
Reuses the HRMS platform console — provision/suspend companies (tenants), assign
the first company admin. SFA modules become available per tenant once enabled.
```
+-----------------------------------------------------------------------------+
| Platform · Companies                                   [+ Create company]   |
| Company            | Code   | Status  | Admins | SFA enabled | Actions       |
| XYZ Pharma         | xyz    | 🟢      | 2      | [x]         | [Open][Suspend]|
| Acme Labs          | acme   | 🟢      | 1      | [ ]         | [Open][Suspend]|
+-----------------------------------------------------------------------------+
```

---

## F. Cross-cutting UI states
- **Offline (US-10):** persistent top banner `⛅ Offline · N queued`; per-record
  `Queued → Syncing → Synced/Conflict` chips; retry on reconnect.
- **Geofence (US-9):** DCR shows live distance; 🟢 within radius, ⚠️ + reason beyond.
- **RBAC:** actions the role lacks are hidden; deep-links to unauthorized screens
  return an "insufficient permissions" empty-state, not a broken page.
- **DPDP consent:** doctor create/edit requires a consent toggle; unconsented
  records are read-limited and flagged 🟡.
- **Loading/empty/error:** spinner on load, friendly empty-states with a primary
  action, inline error banners (mirrors existing HRMS component kit).
