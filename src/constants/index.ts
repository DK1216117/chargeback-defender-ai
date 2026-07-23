export const APP_NAME = 'Chargeback Defender AI';
export const APP_TAGLINE = 'AI-Powered Chargeback Protection for Shopify Merchants';
export const APP_DESCRIPTION = 'Automatically collect evidence and generate professional chargeback dispute packages with AI.';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  CHARGEBACKS: '/chargebacks',
  CASE_DETAIL: '/chargebacks/:id',
  EVIDENCE: '/evidence',
  EVIDENCE_DETAIL: '/evidence/:id',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  CUSTOMERS: '/customers',
  CUSTOMER_DETAIL: '/customers/:id',
  ANALYTICS: '/analytics',
  INTEGRATIONS: '/integrations',
  NOTIFICATIONS: '/notifications',
  BILLING: '/billing',
  SETTINGS: '/settings',
  HELP: '/help',
} as const;

export const SIDEBAR_ITEMS = [
  { label: 'Dashboard', icon: 'LayoutDashboard', path: ROUTES.DASHBOARD },
  { label: 'Chargebacks', icon: 'ShieldAlert', path: ROUTES.CHARGEBACKS },
  { label: 'Evidence AI', icon: 'Brain', path: ROUTES.EVIDENCE },
  { label: 'Orders', icon: 'ShoppingCart', path: ROUTES.ORDERS },
  { label: 'Customers', icon: 'Users', path: ROUTES.CUSTOMERS },
  { label: 'Analytics', icon: 'BarChart3', path: ROUTES.ANALYTICS },
  { label: 'Integrations', icon: 'Puzzle', path: ROUTES.INTEGRATIONS },
  { label: 'Notifications', icon: 'Bell', path: ROUTES.NOTIFICATIONS },
  { label: 'Billing', icon: 'CreditCard', path: ROUTES.BILLING },
  { label: 'Settings', icon: 'Settings', path: ROUTES.SETTINGS },
  { label: 'Help Center', icon: 'HelpCircle', path: ROUTES.HELP },
] as const;

export const STATUS_COLORS: Record<string, string> = {
  open: 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-400',
  pending_evidence: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950/50 dark:text-yellow-400',
  evidence_submitted: 'bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:text-purple-400',
  won: 'bg-green-100 text-green-800 dark:bg-green-950/50 dark:text-green-400',
  lost: 'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-400',
  closed: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400',
  under_review: 'bg-orange-100 text-orange-800 dark:bg-orange-950/50 dark:text-orange-400',
};

export const PRIORITY_COLORS: Record<string, string> = {
  low: 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400',
  medium: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400',
  high: 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400',
  critical: 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400',
};

export const MOCK_MERCHANT = {
  id: 'merch_1',
  name: 'Acme Fashion Store',
  email: 'hello@acmefashion.com',
  domain: 'acmefashion.com',
  plan: 'growth' as const,
  status: 'active' as const,
  totalChargebacks: 156,
  wonChargebacks: 132,
  revenueProtected: 84750,
  joinedAt: '2024-01-15T00:00:00Z',
};