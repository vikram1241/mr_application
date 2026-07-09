import { Routes, Route, Navigate } from 'react-router-dom';
import { useSession } from './app/SessionContext.jsx';
import { PERMISSIONS } from './config/roles.js';
import { HOME_ROUTE } from './config/nav.js';
import AppShell from './components/layout/AppShell.jsx';
import RequireAccess from './app/RequireAccess.jsx';
import NotAuthorized from './pages/NotAuthorized.jsx';

// MR (mobile)
import MrHome from './features/mr/MrHome.jsx';
import MrDoctors from './features/mr/MrDoctors.jsx';
import MrDcr from './features/mr/MrDcr.jsx';
import MrTourPlan from './features/mr/MrTourPlan.jsx';
import MrField from './features/mr/MrField.jsx';
import MrNotifications from './features/mr/MrNotifications.jsx';
// Field Manager
import ManagerDashboard from './features/manager/ManagerDashboard.jsx';
import DcrApprovals from './features/manager/DcrApprovals.jsx';
import TourPlans from './features/manager/TourPlans.jsx';
import FraudReview from './features/manager/FraudReview.jsx';
import ExpenseApprovals from './features/manager/ExpenseApprovals.jsx';
import Deals from './features/manager/Deals.jsx';
import AiInsights from './features/manager/AiInsights.jsx';
// Product Manager
import ClmContent from './features/pm/ClmContent.jsx';
import Engagement from './features/pm/Engagement.jsx';
import ProductsPage from './features/admin/ProductsPage.jsx';
// Admin
import Masters from './features/admin/Masters.jsx';
import Territories from './features/admin/Territories.jsx';
import SecondarySales from './features/admin/SecondarySales.jsx';
import Schemes from './features/admin/Schemes.jsx';
// Superadmin
import Companies from './features/superadmin/Companies.jsx';

const { FIELD_APP, DCR_APPROVE, TP_APPROVE, FRAUD_REVIEW, EXPENSE_APPROVE, AI_INSIGHTS,
  SCHEME_MANAGE, CLM_MANAGE, CLM_ANALYTICS, PRODUCT_MANAGE, MASTER_MANAGE,
  SECONDARY_IMPORT, TENANT_MANAGE } = PERMISSIONS;

function RootRedirect() {
  const { role } = useSession();
  return <Navigate to={HOME_ROUTE[role]} replace />;
}

const g = (can, el) => <RequireAccess can={can} fallback={<NotAuthorized />}>{el}</RequireAccess>;

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<RootRedirect />} />

        {/* MR mobile */}
        <Route path="/mr/home" element={g(FIELD_APP, <MrHome />)} />
        <Route path="/mr/plan" element={g(FIELD_APP, <MrTourPlan />)} />
        <Route path="/mr/dcr" element={g(FIELD_APP, <MrDcr />)} />
        <Route path="/mr/field" element={g(FIELD_APP, <MrField />)} />
        <Route path="/mr/doctors" element={g(FIELD_APP, <MrDoctors />)} />
        <Route path="/mr/notifications" element={g(FIELD_APP, <MrNotifications />)} />

        {/* Field Manager */}
        <Route path="/manager/dashboard" element={g(DCR_APPROVE, <ManagerDashboard />)} />
        <Route path="/manager/dcr-approvals" element={g(DCR_APPROVE, <DcrApprovals />)} />
        <Route path="/manager/tour-plans" element={g(TP_APPROVE, <TourPlans />)} />
        <Route path="/manager/fraud" element={g(FRAUD_REVIEW, <FraudReview />)} />
        <Route path="/manager/expenses" element={g(EXPENSE_APPROVE, <ExpenseApprovals />)} />
        <Route path="/manager/deals" element={g(SCHEME_MANAGE, <Deals />)} />
        <Route path="/manager/ai-insights" element={g(AI_INSIGHTS, <AiInsights />)} />

        {/* Product Manager */}
        <Route path="/pm/clm" element={g(CLM_MANAGE, <ClmContent />)} />
        <Route path="/pm/engagement" element={g(CLM_ANALYTICS, <Engagement />)} />
        <Route path="/pm/products" element={g(PRODUCT_MANAGE, <ProductsPage />)} />

        {/* Admin */}
        <Route path="/admin/masters" element={g(MASTER_MANAGE, <Masters />)} />
        <Route path="/admin/territories" element={g(MASTER_MANAGE, <Territories />)} />
        <Route path="/admin/products" element={g(PRODUCT_MANAGE, <ProductsPage />)} />
        <Route path="/admin/secondary-sales" element={g(SECONDARY_IMPORT, <SecondarySales />)} />
        <Route path="/admin/schemes" element={g(SCHEME_MANAGE, <Schemes />)} />
        <Route path="/admin/clm" element={g(CLM_MANAGE, <ClmContent />)} />

        {/* Superadmin */}
        <Route path="/superadmin/companies" element={g(TENANT_MANAGE, <Companies />)} />

        <Route path="*" element={<RootRedirect />} />
      </Route>
    </Routes>
  );
}
