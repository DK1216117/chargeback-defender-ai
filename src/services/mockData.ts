import type { Chargeback, Order, Customer, Activity, DashboardMetrics, AnalyticsData, Integration, Notification, Plan, TeamMember } from '@/types';

export const mockMetrics: DashboardMetrics = {
  revenueProtected: 84750,
  chargebacksWon: 132,
  openCases: 24,
  evidenceGenerated: 89,
  successRate: 84.6,
  averageResponseTime: 2.4,
  successRateChange: 5.2,
  revenueChange: 12.8,
};

export const mockChargebacks: Chargeback[] = [
  { id: '1', caseId: 'CB-2024-0421', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Jessica Williams', customerEmail: 'jessica.w@email.com', orderId: 'ORD-2024-0842', amount: 1249.00, currency: 'USD', reason: 'Item not received', status: 'open', priority: 'high', riskScore: 7, deadline: '2026-07-25T00:00:00Z', createdAt: '2026-07-10T08:30:00Z', updatedAt: '2026-07-13T10:00:00Z', evidenceCount: 2, assignedTo: 'Sarah Chen' },
  { id: '2', caseId: 'CB-2024-0420', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Michael Rodriguez', customerEmail: 'michael.r@email.com', orderId: 'ORD-2024-0839', amount: 589.99, currency: 'USD', reason: 'Unauthorized transaction', status: 'pending_evidence', priority: 'critical', riskScore: 9, deadline: '2026-07-20T00:00:00Z', createdAt: '2026-07-09T14:15:00Z', updatedAt: '2026-07-13T09:30:00Z', evidenceCount: 1, assignedTo: 'Sarah Chen' },
  { id: '3', caseId: 'CB-2024-0419', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Emily Thompson', customerEmail: 'emily.t@email.com', orderId: 'ORD-2024-0835', amount: 2345.50, currency: 'USD', reason: 'Product not as described', status: 'evidence_submitted', priority: 'high', riskScore: 6, deadline: '2026-07-22T00:00:00Z', createdAt: '2026-07-08T11:00:00Z', updatedAt: '2026-07-12T16:45:00Z', evidenceCount: 4, assignedTo: 'Sarah Chen' },
  { id: '4', caseId: 'CB-2024-0418', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'David Kim', customerEmail: 'david.k@email.com', orderId: 'ORD-2024-0831', amount: 178.25, currency: 'USD', reason: 'Duplicate charge', status: 'won', priority: 'medium', riskScore: 3, deadline: '2026-07-15T00:00:00Z', createdAt: '2026-07-05T09:00:00Z', updatedAt: '2026-07-12T14:20:00Z', evidenceCount: 3 },
  { id: '5', caseId: 'CB-2024-0417', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Sarah Johnson', customerEmail: 'sarah.j@email.com', orderId: 'ORD-2024-0828', amount: 3200.00, currency: 'USD', reason: 'Credit not processed', status: 'under_review', priority: 'critical', riskScore: 8, deadline: '2026-07-18T00:00:00Z', createdAt: '2026-07-04T13:30:00Z', updatedAt: '2026-07-13T08:15:00Z', evidenceCount: 5, assignedTo: 'Sarah Chen' },
  { id: '6', caseId: 'CB-2024-0416', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'James Wilson', customerEmail: 'james.w@email.com', orderId: 'ORD-2024-0825', amount: 445.00, currency: 'USD', reason: 'Item not received', status: 'lost', priority: 'medium', riskScore: 5, deadline: '2026-07-10T00:00:00Z', createdAt: '2026-07-01T10:00:00Z', updatedAt: '2026-07-11T11:30:00Z', evidenceCount: 2 },
  { id: '7', caseId: 'CB-2024-0415', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Anna Martinez', customerEmail: 'anna.m@email.com', orderId: 'ORD-2024-0822', amount: 890.00, currency: 'USD', reason: 'Unauthorized transaction', status: 'open', priority: 'high', riskScore: 7, deadline: '2026-07-28T00:00:00Z', createdAt: '2026-07-10T16:00:00Z', updatedAt: '2026-07-13T07:00:00Z', evidenceCount: 0 },
  { id: '8', caseId: 'CB-2024-0414', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Robert Chen', customerEmail: 'robert.c@email.com', orderId: 'ORD-2024-0819', amount: 1567.80, currency: 'USD', reason: 'Product not as described', status: 'pending_evidence', priority: 'medium', riskScore: 4, deadline: '2026-07-30T00:00:00Z', createdAt: '2026-07-11T09:45:00Z', updatedAt: '2026-07-13T06:30:00Z', evidenceCount: 1 },
];

export const mockOrders: Order[] = [
  { id: '1', orderId: 'ORD-2024-0842', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Jessica Williams', customerEmail: 'jessica.w@email.com', products: [{ id: 'p1', name: 'Premium Leather Jacket', sku: 'PLJ-001', quantity: 1, unitPrice: 1249.00, totalPrice: 1249.00 }], totalAmount: 1249.00, currency: 'USD', paymentStatus: 'paid', fulfillmentStatus: 'fulfilled', trackingNumber: '1Z999AA10123456784', carrier: 'UPS', shippingAddress: { line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201', country: 'US' }, billingAddress: { line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201', country: 'US' }, placedAt: '2026-07-08T10:30:00Z', riskScore: 7 },
  { id: '2', orderId: 'ORD-2024-0839', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Michael Rodriguez', customerEmail: 'michael.r@email.com', products: [{ id: 'p2', name: 'Designer Sunglasses', sku: 'DS-002', quantity: 2, unitPrice: 294.995, totalPrice: 589.99 }], totalAmount: 589.99, currency: 'USD', paymentStatus: 'paid', fulfillmentStatus: 'fulfilled', trackingNumber: '9400111899223456789012', carrier: 'USPS', shippingAddress: { line1: '456 Oak Ave', city: 'Austin', state: 'TX', zip: '73301', country: 'US' }, billingAddress: { line1: '456 Oak Ave', city: 'Austin', state: 'TX', zip: '73301', country: 'US' }, placedAt: '2026-07-07T14:00:00Z', riskScore: 9 },
  { id: '3', orderId: 'ORD-2024-0835', merchantId: 'merch_1', merchantName: 'Acme Fashion Store', customerName: 'Emily Thompson', customerEmail: 'emily.t@email.com', products: [{ id: 'p3', name: 'Cashmere Sweater', sku: 'CS-003', quantity: 1, unitPrice: 345.50, totalPrice: 345.50 }, { id: 'p4', name: 'Silk Scarf', sku: 'SS-004', quantity: 2, unitPrice: 1000.00, totalPrice: 2000.00 }], totalAmount: 2345.50, currency: 'USD', paymentStatus: 'paid', fulfillmentStatus: 'fulfilled', trackingNumber: '1Z999AA10123456785', carrier: 'UPS', shippingAddress: { line1: '789 Pine Rd', city: 'Seattle', state: 'WA', zip: '98101', country: 'US' }, billingAddress: { line1: '789 Pine Rd', city: 'Seattle', state: 'WA', zip: '98101', country: 'US' }, placedAt: '2026-07-06T09:15:00Z', riskScore: 6 },
];

export const mockCustomers: Customer[] = [
  { id: '1', name: 'Jessica Williams', email: 'jessica.w@email.com', totalOrders: 3, totalSpent: 2847.50, lifetimeValue: 4200.00, riskScore: 7, chargebackCount: 1, refundCount: 0, location: 'Portland, OR', joinedAt: '2025-11-15T00:00:00Z', lastOrderAt: '2026-07-08T10:30:00Z' },
  { id: '2', name: 'Michael Rodriguez', email: 'michael.r@email.com', totalOrders: 1, totalSpent: 589.99, lifetimeValue: 589.99, riskScore: 9, chargebackCount: 1, refundCount: 0, location: 'Austin, TX', joinedAt: '2026-06-20T00:00:00Z', lastOrderAt: '2026-07-07T14:00:00Z' },
  { id: '3', name: 'Emily Thompson', email: 'emily.t@email.com', totalOrders: 5, totalSpent: 5678.00, lifetimeValue: 8900.00, riskScore: 6, chargebackCount: 1, refundCount: 1, location: 'Seattle, WA', joinedAt: '2025-03-10T00:00:00Z', lastOrderAt: '2026-07-06T09:15:00Z' },
  { id: '4', name: 'David Kim', email: 'david.k@email.com', totalOrders: 2, totalSpent: 456.50, lifetimeValue: 1200.00, riskScore: 3, chargebackCount: 1, refundCount: 0, location: 'Chicago, IL', joinedAt: '2026-01-05T00:00:00Z', lastOrderAt: '2026-07-05T09:00:00Z' },
  { id: '5', name: 'Sarah Johnson', email: 'sarah.j@email.com', totalOrders: 8, totalSpent: 12450.00, lifetimeValue: 18500.00, riskScore: 8, chargebackCount: 1, refundCount: 2, location: 'New York, NY', joinedAt: '2024-09-01T00:00:00Z', lastOrderAt: '2026-07-04T13:30:00Z' },
];

export const mockActivities: Activity[] = [
  { id: '1', type: 'chargeback_filed', message: 'New chargeback filed for Order #ORD-2024-0842 - $1,249.00', timestamp: '2026-07-13T10:00:00Z', chargebackId: '1' },
  { id: '2', type: 'evidence_submitted', message: 'Evidence submitted for Case #CB-2024-0419 - 4 files', timestamp: '2026-07-12T16:45:00Z', chargebackId: '3' },
  { id: '3', type: 'case_won', message: 'Case #CB-2024-0418 won - $178.25 recovered', timestamp: '2026-07-12T14:20:00Z', chargebackId: '4' },
  { id: '4', type: 'evidence_generated', message: 'AI evidence package generated for Case #CB-2024-0420', timestamp: '2026-07-12T11:00:00Z', chargebackId: '2' },
  { id: '5', type: 'case_lost', message: 'Case #CB-2024-0416 lost - $445.00', timestamp: '2026-07-11T11:30:00Z', chargebackId: '6' },
  { id: '6', type: 'deadline_approaching', message: 'Case #CB-2024-0420 deadline in 7 days', timestamp: '2026-07-13T09:00:00Z', chargebackId: '2' },
];

export const mockAnalytics: AnalyticsData = {
  revenueSaved: [
    { date: 'Jan', value: 5200 }, { date: 'Feb', value: 6800 }, { date: 'Mar', value: 4500 },
    { date: 'Apr', value: 7200 }, { date: 'May', value: 8900 }, { date: 'Jun', value: 10500 },
    { date: 'Jul', value: 8200 },
  ],
  chargebackTrends: [
    { date: 'Jan', value: 12 }, { date: 'Feb', value: 15 }, { date: 'Mar', value: 10 },
    { date: 'Apr', value: 18 }, { date: 'May', value: 14 }, { date: 'Jun', value: 20 },
    { date: 'Jul', value: 16 },
  ],
  winRate: [
    { date: 'Jan', value: 75 }, { date: 'Feb', value: 78 }, { date: 'Mar', value: 82 },
    { date: 'Apr', value: 80 }, { date: 'May', value: 85 }, { date: 'Jun', value: 84 },
    { date: 'Jul', value: 86 },
  ],
  categories: [
    { name: 'Item Not Received', value: 35, color: '#6366f1' },
    { name: 'Unauthorized Transaction', value: 25, color: '#8b5cf6' },
    { name: 'Product Not as Described', value: 20, color: '#a855f7' },
    { name: 'Credit Not Processed', value: 12, color: '#d946ef' },
    { name: 'Duplicate Charge', value: 8, color: '#ec4899' },
  ],
  monthlyPerformance: [
    { month: 'Jan', won: 9, lost: 3, pending: 2 },
    { month: 'Feb', won: 11, lost: 4, pending: 3 },
    { month: 'Mar', won: 8, lost: 2, pending: 1 },
    { month: 'Apr', won: 14, lost: 4, pending: 3 },
    { month: 'May', won: 12, lost: 2, pending: 2 },
    { month: 'Jun', won: 17, lost: 3, pending: 4 },
  ],
};

export const mockIntegrations: Integration[] = [
  { id: '1', name: 'Shopify', description: 'Sync orders and chargeback data automatically', category: 'payment', logo: 'shopify', status: 'connected', connectedAt: '2026-01-15T00:00:00Z' },
  { id: '2', name: 'Stripe', description: 'Process payments and retrieve transaction data', category: 'payment', logo: 'stripe', status: 'connected', connectedAt: '2026-01-15T00:00:00Z' },
  { id: '3', name: 'PayPal', description: 'Import PayPal dispute cases and evidence', category: 'payment', logo: 'paypal', status: 'disconnected' },
  { id: '4', name: 'Gmail', description: 'Import customer email communications as evidence', category: 'email', logo: 'gmail', status: 'connected', connectedAt: '2026-02-01T00:00:00Z' },
  { id: '5', name: 'UPS', description: 'Track shipments and retrieve delivery confirmations', category: 'shipping', logo: 'ups', status: 'connected', connectedAt: '2026-01-20T00:00:00Z' },
  { id: '6', name: 'FedEx', description: 'Track shipments and retrieve delivery confirmations', category: 'shipping', logo: 'fedex', status: 'disconnected' },
  { id: '7', name: 'QuickBooks', description: 'Sync accounting data and invoice records', category: 'accounting', logo: 'quickbooks', status: 'disconnected' },
  { id: '8', name: 'Slack', description: 'Receive chargeback alerts and notifications', category: 'communication', logo: 'slack', status: 'connected', connectedAt: '2026-03-01T00:00:00Z' },
];

export const mockNotifications: Notification[] = [
  { id: '1', type: 'deadline', title: 'Deadline Approaching', message: 'Case #CB-2024-0420 due in 7 days - Evidence required', read: false, createdAt: '2026-07-13T09:00:00Z', actionUrl: '/chargebacks/2' },
  { id: '2', type: 'evidence_ready', title: 'Evidence AI Complete', message: 'Dispute package ready for Case #CB-2024-0421', read: false, createdAt: '2026-07-13T08:00:00Z', actionUrl: '/evidence/1' },
  { id: '3', type: 'case_update', title: 'Case Won', message: 'Case #CB-2024-0418 resolved in your favor - $178.25 recovered', read: false, createdAt: '2026-07-12T14:20:00Z', actionUrl: '/chargebacks/4' },
  { id: '4', type: 'new_chargeback', title: 'New Chargeback Filed', message: '$1,249.00 dispute for Order #ORD-2024-0842', read: true, createdAt: '2026-07-10T08:30:00Z', actionUrl: '/chargebacks/1' },
  { id: '5', type: 'team_mention', title: 'Team Mention', message: 'Sarah mentioned you in Case #CB-2024-0419', read: true, createdAt: '2026-07-09T16:00:00Z', actionUrl: '/chargebacks/3' },
];

export const mockPlans: Plan[] = [
  { id: 'starter', name: 'Starter', description: 'For small stores getting started with chargeback protection', price: 29, currency: 'USD', interval: 'monthly', features: ['Up to 100 orders/month', 'Basic evidence collection', 'Email support', '1 user seat'] },
  { id: 'growth', name: 'Growth', description: 'For growing stores that need automated protection', price: 79, currency: 'USD', interval: 'monthly', features: ['Up to 1,000 orders/month', 'AI-powered evidence generation', 'Priority support', '5 user seats', 'Integrations', 'Analytics dashboard'], popular: true },
  { id: 'enterprise', name: 'Enterprise', description: 'For high-volume stores requiring full automation', price: 199, currency: 'USD', interval: 'monthly', features: ['Unlimited orders', 'Advanced AI automation', 'Dedicated account manager', 'Unlimited user seats', 'Custom integrations', 'API access', 'SLA guarantee'] },
];

export const mockTeamMembers: TeamMember[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@acmefashion.com', role: 'admin', status: 'active', joinedAt: '2026-01-15T00:00:00Z' },
  { id: '2', name: 'Alex Rivera', email: 'alex@acmefashion.com', role: 'member', status: 'active', joinedAt: '2026-02-01T00:00:00Z' },
  { id: '3', name: 'Jordan Park', email: 'jordan@acmefashion.com', role: 'member', status: 'active', joinedAt: '2026-03-10T00:00:00Z' },
  { id: '4', name: 'Taylor Swift', email: 'taylor@acmefashion.com', role: 'viewer', status: 'invited', joinedAt: '2026-06-01T00:00:00Z' },
];