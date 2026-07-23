export type Priority = 'high' | 'medium' | 'low' | 'critical';
export type ChargebackStatus = 'draft' | 'under_review' | 'processing' | 'won' | 'lost' | 'open' | 'pending_evidence' | 'evidence_submitted';
export type FulfillmentStatus = 'fulfilled' | 'unfulfilled' | 'in_transit' | 'delivered';
export type PaymentStatus = 'paid' | 'refunded' | 'partially_refunded' | 'pending';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface OrderItem {
  id: string;
  name: string;
  sku?: string;
  quantity: number;
  price?: number;
  unitPrice?: number;
  totalPrice?: number;
  image?: string;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Order {
  id: string;
  orderId?: string;
  orderNumber?: string; // e.g. #1084
  merchantId?: string;
  merchantName?: string;
  customerName: string;
  customerEmail: string;
  date?: string;
  placedAt?: string;
  amount?: number;
  totalAmount?: number;
  currency: string;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  riskLevel?: RiskLevel;
  riskScore?: number;
  items?: OrderItem[];
  products?: OrderItem[];
  trackingNumber?: string;
  carrier?: string;
  shippingAddress?: Address;
  billingAddress?: Address;
}

export interface EvidencePackage {
  invoiceUrl?: string;
  deliveryConfirmationUrl?: string;
  customerEmailThreadUrl?: string;
  refundPolicyUrl?: string;
  customLetter?: string;
  checklist?: {
    invoiceMatched: boolean;
    trackingActive: boolean;
    customerReplied: boolean;
    termsAccepted: boolean;
  };
}

export interface Chargeback {
  id: string;
  caseId?: string;
  merchantId?: string;
  merchantName?: string;
  orderId: string;
  orderNumber?: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  currency: string;
  status: ChargebackStatus;
  priority: Priority;
  riskScore: number; // 0 to 100
  deadline: string;
  reason: string;
  reasonCode?: string; // e.g. "UA02"
  gateway?: string; // e.g. "Stripe", "PayPal"
  evidenceProgress?: number; // 0 to 100
  evidenceCount?: number;
  evidenceSubmittedAt?: string;
  trackingNumber?: string;
  carrier?: string;
  createdAt: string;
  updatedAt?: string;
  assignedTo?: string;
  merchantNotes?: string[];
  aiRecommendation?: string;
  confidenceScore?: number; // 0 to 100
  aiSummary?: string;
  evidencePackage?: EvidencePackage;
}

export interface CustomerActivity {
  id: string;
  type: string;
  description?: string;
  message?: string;
  date?: string;
  timestamp?: string;
  chargebackId?: string;
}

export type Activity = CustomerActivity;

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location: string;
  avatar?: string;
  ltv?: number;
  lifetimeValue?: number;
  totalSpent?: number;
  ordersCount?: number;
  totalOrders?: number;
  chargebacksCount?: number;
  chargebackCount?: number;
  refundCount?: number;
  refundRatio?: number;
  riskScore: number;
  firstSeen?: string;
  joinedAt?: string;
  lastOrderAt?: string;
  activities?: CustomerActivity[];
}

export interface DashboardMetrics {
  revenueProtected: number;
  chargebacksWon: number;
  openCases: number;
  evidenceGenerated: number;
  successRate: number;
  averageResponseTime: number;
  successRateChange: number;
  revenueChange: number;
}

export interface AnalyticsData {
  revenueSaved: { date: string; value: number }[];
  chargebackTrends: { date: string; value: number }[];
  winRate: { date: string; value: number }[];
  categories: { name: string; value: number; color: string }[];
  monthlyPerformance: { month: string; won: number; lost: number; pending: number }[];
}

export interface Integration {
  id: string;
  name: string;
  category: 'store' | 'gateway' | 'email' | 'shipping' | 'accounting' | 'notifications' | 'payment' | 'communication';
  logo: string;
  description: string;
  status: 'connected' | 'disconnected' | 'connecting';
  connectedAt?: string;
}

export interface Notification {
  id: string;
  type: 'evidence_ready' | 'deadline_warning' | 'import_failed' | 'new_chargeback' | 'team_mention' | 'deadline' | 'case_update';
  title: string;
  message: string;
  date?: string;
  createdAt?: string;
  isRead?: boolean;
  read?: boolean;
  link?: string;
  actionUrl?: string;
}

export interface Workspace {
  id: string;
  name: string;
  domain: string;
  plan: string;
  logoColor: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'member';
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  action: string;
  details: string;
  ipAddress: string;
  date: string;
}

export interface MetricCardData {
  title: string;
  value: string | number;
  change: number; // percentage change, e.g. +12.4
  changeType: 'increase' | 'decrease' | 'neutral';
  timeframe: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'yearly';
  features: string[];
  popular?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  status: 'active' | 'invited' | 'inactive';
  joinedAt: string;
  avatar?: string;
}