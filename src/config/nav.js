import {
  LayoutDashboard, Users, Stethoscope, Building2, Map, Package, FileSpreadsheet,
  Handshake, Compass, ClipboardCheck, CalendarRange, ShieldAlert, Receipt,
  PlayCircle, BarChart3, Home, CalendarDays, ClipboardList, Boxes, Bell
} from 'lucide-react';

// Navigation per role. `to` matches a route path. MR items render as bottom-tabs.
export const NAV = {
  superadmin: [
    { to: '/superadmin/companies', label: 'Companies', icon: Building2 }
  ],
  admin: [
    { to: '/admin/masters', label: 'Master Data', icon: Users },
    { to: '/admin/territories', label: 'Territories', icon: Map },
    { to: '/admin/products', label: 'Products', icon: Package },
    { to: '/admin/secondary-sales', label: 'Secondary Sales', icon: FileSpreadsheet },
    { to: '/admin/schemes', label: 'Schemes', icon: Handshake },
    { to: '/admin/clm', label: 'CLM Content', icon: PlayCircle }
  ],
  field_manager: [
    { to: '/manager/dashboard', label: 'Team Dashboard', icon: LayoutDashboard },
    { to: '/manager/dcr-approvals', label: 'DCR Approvals', icon: ClipboardCheck },
    { to: '/manager/tour-plans', label: 'Tour Plans', icon: CalendarRange },
    { to: '/manager/fraud', label: 'Fraud Review', icon: ShieldAlert },
    { to: '/manager/expenses', label: 'Expense Approvals', icon: Receipt },
    { to: '/manager/deals', label: 'Deals', icon: Handshake },
    { to: '/manager/ai-insights', label: 'AI Insights', icon: Compass }
  ],
  product_manager: [
    { to: '/pm/clm', label: 'CLM Content', icon: PlayCircle },
    { to: '/pm/engagement', label: 'Engagement', icon: BarChart3 },
    { to: '/pm/products', label: 'Products', icon: Package }
  ],
  // MR — mobile bottom-tab navigation.
  mr: [
    { to: '/mr/home', label: 'Home', icon: Home },
    { to: '/mr/plan', label: 'Plan', icon: CalendarDays },
    { to: '/mr/dcr', label: 'DCR', icon: ClipboardList },
    { to: '/mr/field', label: 'Field', icon: Boxes },
    { to: '/mr/notifications', label: 'Alerts', icon: Bell }
  ]
};

// Landing route per role.
export const HOME_ROUTE = {
  superadmin: '/superadmin/companies',
  admin: '/admin/masters',
  field_manager: '/manager/dashboard',
  product_manager: '/pm/clm',
  mr: '/mr/home'
};

export { Stethoscope };
