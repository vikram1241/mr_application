// Central mock dataset for the demo. No backend — pages read from here (via the
// useMock hook) so every screen renders with realistic pan-India pharma data.

export const companies = [
  { id: 'c1', name: 'Zenith Pharma', code: 'zenith', status: 'active', admins: 2, sfaEnabled: true },
  { id: 'c2', name: 'Acme Labs', code: 'acme', status: 'active', admins: 1, sfaEnabled: false },
  { id: 'c3', name: 'CureWell Biotech', code: 'curewell', status: 'suspended', admins: 1, sfaEnabled: true }
];

export const territories = [
  { id: 't1', name: 'North', level: 'region', parentId: null },
  { id: 't2', name: 'Delhi', level: 'area', parentId: 't1' },
  { id: 't3', name: 'South Delhi', level: 'beat', parentId: 't2', mr: 'Rahul Kumar' },
  { id: 't4', name: 'Noida', level: 'beat', parentId: 't2', mr: 'Amit Patel' },
  { id: 't5', name: 'South', level: 'region', parentId: null },
  { id: 't6', name: 'Bengaluru', level: 'area', parentId: 't5' },
  { id: 't7', name: 'Koramangala', level: 'beat', parentId: 't6', mr: 'Neha Gupta' }
];

export const products = [
  { id: 'p1', brand: 'Cardiogen-40', sku: 'CG40', division: 'Cardiology', sampleEligible: true, price: 84900 },
  { id: 'p2', brand: 'Lipex', sku: 'LPX', division: 'Cardiology', sampleEligible: true, price: 42000 },
  { id: 'p3', brand: 'Neurocalm', sku: 'NRC', division: 'Neuro', sampleEligible: false, price: 61000 },
  { id: 'p4', brand: 'Pediacough', sku: 'PDC', division: 'Pediatrics', sampleEligible: true, price: 15000 }
];

export const doctors = [
  { id: 'd1', name: 'Dr. A. Mehta', specialty: 'Cardiologist', reg: 'MH-99231', territory: 'South Delhi', class: 'A', lastVisitDays: 9, consent: true, clinic: 'Mehta Heart Clinic' },
  { id: 'd2', name: 'Dr. S. Rao', specialty: 'Pediatrician', reg: 'DL-40112', territory: 'Noida', class: 'B', lastVisitDays: 3, consent: false, clinic: 'Rao Child Care' },
  { id: 'd3', name: 'Dr. K. Iyer', specialty: 'Cardiologist', reg: 'KA-55190', territory: 'Koramangala', class: 'A', lastVisitDays: 21, consent: true, clinic: 'Iyer Cardiac Center' },
  { id: 'd4', name: 'Dr. P. Sen', specialty: 'Physician', reg: 'DL-11902', territory: 'South Delhi', class: 'C', lastVisitDays: 14, consent: true, clinic: 'Sen Poly Clinic' }
];

export const distributors = [
  { id: 's1', name: 'MedPlus Distributors', type: 'stockist', gstin: '07ABCDE1234F1Z5', territory: 'Delhi', creditLimit: 5000000, outstanding: 1200000 },
  { id: 's2', name: 'Apollo Distribution', type: 'stockist', gstin: '29XYZAB6789K1Z2', territory: 'Bengaluru', creditLimit: 3000000, outstanding: 450000 },
  { id: 's3', name: 'City Retail Pharmacy', type: 'retailer', gstin: '07LMNOP4567Q1Z8', territory: 'Delhi', creditLimit: 500000, outstanding: 80000 }
];

export const mrs = [
  { id: 'm1', name: 'Rahul Kumar', empId: 'MR-1001', territory: 'South Delhi', manager: 'Suresh Nair', status: 'active', callsToday: 4, coverage: 71 },
  { id: 'm2', name: 'Amit Patel', empId: 'MR-1002', territory: 'Noida', manager: 'Suresh Nair', status: 'active', callsToday: 3, coverage: 64 },
  { id: 'm3', name: 'Neha Gupta', empId: 'MR-1003', territory: 'Koramangala', manager: 'Suresh Nair', status: 'offline', callsToday: 2, coverage: 58 }
];

// The signed-in identity per role (demo).
export const identities = {
  superadmin: { name: 'Platform Admin', email: 'super@platform.local', company: 'Platform' },
  admin: { name: 'Ananya Desai', email: 'admin@zenith.com', company: 'Zenith Pharma' },
  field_manager: { name: 'Suresh Nair', email: 'suresh.asm@zenith.com', company: 'Zenith Pharma', team: 'North' },
  product_manager: { name: 'Vivek Menon', email: 'vivek.pm@zenith.com', company: 'Zenith Pharma' },
  mr: { name: 'Rahul Kumar', email: 'rahul.mr@zenith.com', company: 'Zenith Pharma', territory: 'South Delhi', empId: 'MR-1001' }
};

export const dcrs = [
  { id: 'r1', mr: 'Rahul Kumar', doctor: 'Dr. A. Mehta', products: ['Cardiogen-40', 'Lipex'], distanceM: 42, geo: 'ok', time: '10:04', date: '2026-08-08', status: 'pending' },
  { id: 'r2', mr: 'Rahul Kumar', doctor: 'Dr. S. Rao', products: ['Neurocalm'], distanceM: 610, geo: 'flag', time: '12:36', date: '2026-08-08', status: 'pending' },
  { id: 'r3', mr: 'Amit Patel', doctor: 'Dr. K. Iyer', products: ['Cardiogen-40'], distanceM: 30, geo: 'ok', time: '11:10', date: '2026-08-08', status: 'pending' },
  { id: 'r4', mr: 'Neha Gupta', doctor: 'Dr. P. Sen', products: ['Lipex'], distanceM: 88, geo: 'ok', time: '09:50', date: '2026-08-07', status: 'approved' }
];

export const tourPlan = {
  mr: 'Rahul Kumar', month: 'Aug 2026', status: 'submitted', coverage: 62, workingDays: 24, planned: 18,
  days: [
    { date: '2026-08-04', beat: 'South Delhi', doctors: 6 },
    { date: '2026-08-05', beat: 'Noida', doctors: 5 },
    { date: '2026-08-06', beat: '—', doctors: 0 },
    { date: '2026-08-07', beat: 'Gurgaon', doctors: 5 },
    { date: '2026-08-08', beat: 'South Delhi', doctors: 4 }
  ]
};

export const fraudFlags = [
  { id: 'f1', mr: 'Rahul Kumar', doctor: 'Dr. S. Rao', distanceM: 180, speed: null, mock: false, date: '2026-08-08' },
  { id: 'f2', mr: 'Neha Gupta', doctor: 'Dr. P. Sen', distanceM: 55, speed: 140, mock: false, date: '2026-08-08' },
  { id: 'f3', mr: 'Amit Patel', doctor: 'Dr. K. Iyer', distanceM: 60, speed: null, mock: true, date: '2026-08-07' }
];

export const expenses = [
  { id: 'e1', mr: 'Rahul Kumar', date: '2026-08-08', distanceKm: 32, ta: 25600, da: 30000, receipts: 1, status: 'pending' },
  { id: 'e2', mr: 'Amit Patel', date: '2026-08-08', distanceKm: 21, ta: 16800, da: 30000, receipts: 2, status: 'pending' },
  { id: 'e3', mr: 'Neha Gupta', date: '2026-08-07', distanceKm: 40, ta: 32000, da: 30000, receipts: 1, status: 'approved' }
];

export const primaryOrders = [
  { id: 'o1', mr: 'Rahul Kumar', distributor: 'MedPlus Distributors', lines: [{ product: 'Cardiogen-40', qty: 100 }, { product: 'Lipex', qty: 50 }], value: 10490000, status: 'submitted' }
];

export const rcpa = [
  { id: 'rc1', chemist: 'Apollo Chemist', doctor: 'Dr. A. Mehta', rows: [{ brand: 'Cardiogen-40', units: 30, competitor: false }, { brand: 'Telma', units: 45, competitor: true }, { brand: 'Amlong', units: 20, competitor: true }] }
];

export const samples = [
  { id: 'sm1', product: 'Cardiogen-40', allotted: 50, balance: 45 },
  { id: 'sm2', product: 'Lipex', allotted: 30, balance: 30 },
  { id: 'sm3', product: 'Pediacough', allotted: 40, balance: 22 }
];

export const clmContent = [
  { id: 'cl1', product: 'Cardiogen-40', title: 'Efficacy deck', format: 'PDF', version: 3, mlr: 'approved' },
  { id: 'cl2', product: 'Cardiogen-40', title: 'MOA animation', format: 'Video', version: 2, mlr: 'in-review' },
  { id: 'cl3', product: 'Cardiogen-40', title: 'Dosage HTML5', format: 'HTML5', version: 1, mlr: 'rejected' },
  { id: 'cl4', product: 'Lipex', title: 'Patient adherence', format: 'PDF', version: 1, mlr: 'approved' }
];

export const engagement = {
  product: 'Cardiogen-40', avgTime: '3m 12s', sessions: 214, doctorsReached: 138,
  slides: [8, 22, 42, 9, 4, 15, 3, 7],
  topMrs: [{ name: 'Rahul Kumar', time: '4m 01s' }, { name: 'Amit Patel', time: '3m 40s' }]
};

export const secondarySales = {
  lastRun: '2026-08-07', rows: 1204, unmatched: 3,
  movement: [{ product: 'Cardiogen-40', units: 4320 }, { product: 'Lipex', units: 2110 }, { product: 'Pediacough', units: 980 }]
};

export const schemes = [
  { id: 'sc1', name: '10+1 bundle', type: 'bundle', rule: 'buy 10 get 1 free', margin: 22, status: 'active' },
  { id: 'sc2', name: 'Festive 8%', type: 'discount', rule: '8% on orders ≥ ₹50k', margin: 17, status: 'pending' }
];

export const aiInsights = {
  overdue: 7, reallocations: 3,
  items: [
    { text: 'Dr. Iyer (A) overdue 21d → assign Rahul (nearest, 0.8km)', kind: 'overdue' },
    { text: 'Beat "Noida-2" under-covered 40% → +1 visit/week', kind: 'coverage' },
    { text: 'Dr. Mehta (A) due for follow-up in 2 days', kind: 'followup' }
  ]
};

export const notifications = [
  { id: 'n1', icon: '🎂', text: "Dr. Mehta's birthday today", kind: 'relationship' },
  { id: 'n2', icon: '💍', text: "Dr. Rao's anniversary on Sunday", kind: 'relationship' },
  { id: 'n3', icon: '⚠️', text: 'Dr. Iyer overdue for a visit (21 days)', kind: 'overdue' },
  { id: 'n4', icon: '🤖', text: 'Suggested optimal route is ready', kind: 'ai' }
];

export const managerStats = { mrs: 8, workingToday: 6, onLeave: 1, callsToday: 46, callAvg: 60, coverage: 71, geofenceFails: 3 };
