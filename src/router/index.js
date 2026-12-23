import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth.js';

import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import AccountsView from '../views/AccountsView.vue';
import ApprovalsView from '../views/ApprovalsView.vue';
import ProductsView from '../views/ProductsView.vue';
import MachinesView from '../views/MachinesView.vue';
import CustomersView from '../views/CustomersView.vue';
import SuppliersView from '../views/SuppliersView.vue';
import SettingsView from '../views/SettingsView.vue';
import InventoryView from '../views/InventoryView.vue';
import SalesView from '../views/SalesView.vue';
import ReconciliationView from '../views/ReconciliationView.vue';
import StockReconView from '../views/StockReconView.vue';
import CashReconView from '../views/CashReconView.vue';
import CashlessReconView from '../views/CashlessReconView.vue';
import ReconReviewView from '../views/ReconReviewView.vue';
import ReconDashboardView from '../views/ReconDashboardView.vue';
import ExpensesView from '../views/ExpensesView.vue';
import ReportsView from '../views/ReportsView.vue';
import BalanceSheetView from '../views/BalanceSheetView.vue';
import ChartOfAccountsView from '../views/ChartOfAccountsView.vue';
import CostCentersView from '../views/CostCentersView.vue';
import JournalEntryView from '../views/JournalEntryView.vue';
import JournalReportsView from '../views/JournalReportsView.vue';
import GeneralLedgerView from '../views/GeneralLedgerView.vue';
import InventorySubledgerView from '../views/InventorySubledgerView.vue';
import APSubledgerView from '../views/APSubledgerView.vue';
import CreditCardLedgerView from '../views/CreditCardLedgerView.vue';
import ARSubledgerView from '../views/ARSubledgerView.vue';
import MachineSubledgerView from '../views/MachineSubledgerView.vue';
import OpeningBalancesView from '../views/OpeningBalancesView.vue';
import PeriodCloseView from '../views/PeriodCloseView.vue';
import TrialBalanceView from '../views/TrialBalanceView.vue';
import GLIncomeStatementView from '../views/GLIncomeStatementView.vue';
import GLBalanceSheetView from '../views/GLBalanceSheetView.vue';
import CashFlowView from '../views/CashFlowView.vue';
import FixedAssetsView from '../views/FixedAssetsView.vue';
import AccountingOverviewView from '../views/AccountingOverviewView.vue';
import AuditTrailView from '../views/AuditTrailView.vue';
import QuotationsView from '../views/QuotationsView.vue';
import SalesOrdersView from '../views/SalesOrdersView.vue';
import PaymentComparisonView from '../views/PaymentComparisonView.vue';
import CustomerLedgerView from '../views/CustomerLedgerView.vue';
import PurchasesView from '../views/PurchasesView.vue';
import PriceSimulatorView from '../views/PriceSimulatorView.vue';
import TransfersView from '../views/TransfersView.vue';
import RiderDeliveriesView from '../views/RiderDeliveriesView.vue';
import ReimbursementsView from '../views/ReimbursementsView.vue';
import RidersView from '../views/RidersView.vue';
import EmployeesView from '../views/EmployeesView.vue';
import AttendanceView from '../views/AttendanceView.vue';
import LeavesView from '../views/LeavesView.vue';
import PayrollCalculatorView from '../views/PayrollCalculatorView.vue';
import PayrollProcessingView from '../views/PayrollProcessingView.vue';
import LoansView from '../views/LoansView.vue';
import PayslipView from '../views/PayslipView.vue';
import ThirteenthMonthView from '../views/ThirteenthMonthView.vue';
import PayrollDashboardView from '../views/PayrollDashboardView.vue';
import RemittanceView from '../views/RemittanceView.vue';
import PayrollReportsView from '../views/PayrollReportsView.vue';
import ExecutiveDashboardView from '../views/ExecutiveDashboardView.vue';

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { public: true } },
  { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/products',  name: 'products',  component: ProductsView,  meta: { requiresAuth: true, module: 'inventory' } },
  { path: '/machines',  name: 'machines',  component: MachinesView,  meta: { requiresAuth: true, module: 'machineOps' } },
  { path: '/customers', name: 'customers', component: CustomersView, meta: { requiresAuth: true, module: 'sales' } },
  { path: '/suppliers', name: 'suppliers', component: SuppliersView, meta: { requiresAuth: true, module: 'purchases' } },
  { path: '/sales', name: 'sales', component: SalesView, meta: { requiresAuth: true, module: 'sales' } },
  { path: '/inventory', name: 'inventory', component: InventoryView, meta: { requiresAuth: true, module: 'inventory' } },
  { path: '/purchases', name: 'purchases', component: PurchasesView, meta: { requiresAuth: true, module: 'purchases' } },
  { path: '/price-simulator', name: 'pricesimulator', component: PriceSimulatorView, meta: { requiresAuth: true, module: 'inventory' } },
  { path: '/transfers', name: 'transfers', component: TransfersView, meta: { requiresAuth: true, module: 'inventory' } },
  { path: '/reconciliation', name: 'reconciliation', component: ReconciliationView, meta: { requiresAuth: true, module: 'reconciliation' } },
  { path: '/recon-stock', name: 'reconstock', component: StockReconView, meta: { requiresAuth: true, module: 'reconciliation' } },
  { path: '/recon-cash', name: 'reconcash', component: CashReconView, meta: { requiresAuth: true, module: 'reconciliation' } },
  { path: '/recon-cashless', name: 'reconcashless', component: CashlessReconView, meta: { requiresAuth: true, module: 'reconciliation' } },
  { path: '/recon-review', name: 'reconreview', component: ReconReviewView, meta: { requiresAuth: true, module: 'reconciliation' } },
  { path: '/recon-dashboard', name: 'recondashboard', component: ReconDashboardView, meta: { requiresAuth: true, module: 'reconciliation' } },
  { path: '/expenses', name: 'expenses', component: ExpensesView, meta: { requiresAuth: true, module: 'expenses' } },
  { path: '/reports', name: 'reports', component: ReportsView, meta: { requiresAuth: true, module: 'reports' } },
  { path: '/balance-sheet', name: 'balancesheet', component: BalanceSheetView, meta: { requiresAuth: true, module: 'reports' } },
  { path: '/accounting-overview', name: 'accountingoverview', component: AccountingOverviewView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/coa', name: 'coa', component: ChartOfAccountsView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/cost-centers', name: 'costcenters', component: CostCentersView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/journal', name: 'journal', component: JournalEntryView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/journal-reports', name: 'journalreports', component: JournalReportsView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/general-ledger', name: 'generalledger', component: GeneralLedgerView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/subledger-inventory', name: 'subledgerinventory', component: InventorySubledgerView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/subledger-ap', name: 'subledgerap', component: APSubledgerView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/credit-card-ledger', name: 'subledgercc', component: CreditCardLedgerView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/subledger-ar', name: 'subledgerar', component: ARSubledgerView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/subledger-machine', name: 'subledgermachine', component: MachineSubledgerView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/opening-balances', name: 'openingbalances', component: OpeningBalancesView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/period-close', name: 'periodclose', component: PeriodCloseView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/trial-balance', name: 'trialbalance', component: TrialBalanceView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/gl-income-statement', name: 'glincome', component: GLIncomeStatementView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/gl-balance-sheet', name: 'glbalancesheet', component: GLBalanceSheetView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/cash-flow', name: 'cashflow', component: CashFlowView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/fixed-assets', name: 'fixedassets', component: FixedAssetsView, meta: { requiresAuth: true, module: 'accounting' } },
  { path: '/quotations', name: 'quotations', component: QuotationsView, meta: { requiresAuth: true, module: 'sales' } },
  { path: '/sales-orders', name: 'salesorders', component: SalesOrdersView, meta: { requiresAuth: true, module: 'sales' } },
  { path: '/payment-compare', name: 'paymentcompare', component: PaymentComparisonView, meta: { requiresAuth: true, module: 'sales' } },
  { path: '/customer-ledger', name: 'customerledger', component: CustomerLedgerView, meta: { requiresAuth: true, module: 'sales' } },
  { path: '/rider-deliveries', name: 'riderdeliveries', component: RiderDeliveriesView, meta: { requiresAuth: true, riderAllowed: true } },
  { path: '/reimbursements', name: 'reimbursements', component: ReimbursementsView, meta: { requiresAuth: true, riderAllowed: true } },
  { path: '/riders', name: 'riders', component: RidersView, meta: { requiresAuth: true, ownerOnly: true } },
  { path: '/employees', name: 'employees', component: EmployeesView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/attendance', name: 'attendance', component: AttendanceView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/leaves', name: 'leaves', component: LeavesView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/payroll-calculator', name: 'payrollcalc', component: PayrollCalculatorView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/payroll-processing', name: 'payrollprocessing', component: PayrollProcessingView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/loans', name: 'loans', component: LoansView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/payslips', name: 'payslips', component: PayslipView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/thirteenth-month', name: 'thirteenth', component: ThirteenthMonthView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/payroll-dashboard', name: 'payrolldash', component: PayrollDashboardView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/remittances', name: 'remittances', component: RemittanceView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/payroll-reports', name: 'payrollreports', component: PayrollReportsView, meta: { requiresAuth: true, module: 'payroll' } },
  { path: '/approvals', name: 'approvals', component: ApprovalsView, meta: { requiresAuth: true, ownerOnly: true } },
  { path: '/accounts',  name: 'accounts',  component: AccountsView,  meta: { requiresAuth: true, ownerOnly: true } },
  { path: '/audit',     name: 'audittrail', component: AuditTrailView, meta: { requiresAuth: true, ownerOnly: true } },
  { path: '/settings',  name: 'settings',  component: SettingsView,  meta: { requiresAuth: true, ownerOnly: true } },
  { path: '/operations-dashboard', name: 'execdashboard', component: ExecutiveDashboardView, meta: { requiresAuth: true, module: 'reports' } },
];

const router = createRouter({ history: createWebHistory(), routes });

// Helper: may access ba ang user sa isang module? (VIEW pataas)
function canAccessModule(auth, module) {
  if (auth.isOwner) return true;
  const lvl = auth.user?.permissions?.[module];
  return lvl && lvl !== 'NONE';
}

router.beforeEach((to) => {
  const auth = useAuthStore();
  auth.ensureValidSession(); // expired na token (hal. kinabukasan) → diretso sa login
  const isRider = auth.user?.role === 'RIDER';
  if (to.meta.requiresAuth && !auth.isLoggedIn) return { name: 'login' };

  // RIDER: naka-kulong sa Rider section lang.
  if (isRider) {
    if (to.name === 'login') return auth.isLoggedIn ? { name: 'riderdeliveries' } : true;
    if (!to.meta.riderAllowed) return { name: 'riderdeliveries' };
    return true;
  }

  if (to.meta.ownerOnly && !(auth.isOwner || auth.isSuperadmin)) return { name: 'dashboard' };
  if (to.meta.module && !canAccessModule(auth, to.meta.module)) return { name: 'dashboard' };
  if (to.name === 'login' && auth.isLoggedIn) return { name: 'dashboard' };
  return true;
});

export default router;
