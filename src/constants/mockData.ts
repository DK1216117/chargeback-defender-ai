import { Chargeback, Order, Customer, Integration, Notification, AuditLog } from '../types';

export const MOCK_INTEGRATIONS: Integration[] = [
  {
    id: 'shopify',
    name: 'Shopify',
    category: 'store',
    logo: 'ShoppingBag',
    description: 'Import order details, customer profiles, shipping profiles and policies automatically.',
    status: 'connected',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'gateway',
    logo: 'CreditCard',
    description: 'Sync disputes, transaction timelines, and submit evidence packages directly.',
    status: 'connected',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    category: 'gateway',
    logo: 'DollarSign',
    description: 'Retrieve PayPal Dispute API info and sync proof of delivery dynamically.',
    status: 'disconnected',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'email',
    logo: 'Mail',
    description: 'Scan communication threads for customer agreements and shipping communications.',
    status: 'connected',
  },
  {
    id: 'outlook',
    name: 'Outlook',
    category: 'email',
    logo: 'Mail',
    description: 'Connect Outlook account to parse emails for customer evidence records.',
    status: 'disconnected',
  },
  {
    id: 'ups',
    name: 'UPS',
    category: 'shipping',
    logo: 'Truck',
    description: 'Fetch official UPS proofs of delivery, including signature images and weights.',
    status: 'connected',
  },
  {
    id: 'fedex',
    name: 'FedEx',
    category: 'shipping',
    logo: 'Truck',
    description: 'Track FedEx parcels, fetch detailed delivery logs and geo-location details.',
    status: 'connected',
  },
  {
    id: 'dhl',
    name: 'DHL Express',
    category: 'shipping',
    logo: 'Truck',
    description: 'Pull international shipping logs, customs records and delivery details.',
    status: 'disconnected',
  },
  {
    id: 'easypost',
    name: 'EasyPost',
    category: 'shipping',
    logo: 'Package',
    description: 'Aggregated tracking support across 100+ parcel carriers worldwide.',
    status: 'disconnected',
  },
  {
    id: 'quickbooks',
    name: 'QuickBooks',
    category: 'accounting',
    logo: 'BookOpen',
    description: 'Sync chargeback expenses and dispute adjustments to accounting ledgers.',
    status: 'disconnected',
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'notifications',
    logo: 'MessageSquare',
    description: 'Send alerts for high-priority incoming chargebacks and evidence review notifications.',
    status: 'disconnected',
  },
  {
    id: 'zapier',
    name: 'Zapier',
    category: 'notifications',
    logo: 'Zap',
    description: 'Trigger workflows across 5,000+ external tools upon winning/losing cases.',
    status: 'disconnected',
  },
  {
    id: 'webhook',
    name: 'Custom Webhooks',
    category: 'notifications',
    logo: 'Code',
    description: 'Receive real-time HTTPS callbacks for dispute events and evidence generations.',
    status: 'disconnected',
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'new_chargeback',
    title: 'New Dispute Opened',
    message: 'Chargeback #CB-9024 (unrecognized charge) opened for Shopify Order #1842. Amount: $289.00.',
    date: '2026-07-13T18:12:00Z',
    isRead: false,
    link: '/chargebacks/cb-9024'
  },
  {
    id: 'n2',
    type: 'evidence_ready',
    title: 'Evidence Package Compiled',
    message: 'AI has completed evidence collection for Case #CB-8120. Confidence score: 96%. Ready to review.',
    date: '2026-07-13T10:45:00Z',
    isRead: false,
    link: '/chargebacks/cb-8120'
  },
  {
    id: 'n3',
    type: 'deadline_warning',
    title: 'Dispute Deadline Approaching',
    message: 'Urgent: Submission deadline in 24 hours for #CB-7422 (Product not received).',
    date: '2026-07-12T14:00:00Z',
    isRead: true,
    link: '/chargebacks/cb-7422'
  },
  {
    id: 'n4',
    type: 'team_mention',
    title: 'Sarah mentioned you',
    message: 'Sarah left a note: "Please double check the UPS signature delivery pdf on order #1240."',
    date: '2026-07-11T09:30:00Z',
    isRead: true,
    link: '/chargebacks/cb-8120'
  },
  {
    id: 'n5',
    type: 'import_failed',
    title: 'Shopify Sync Incomplete',
    message: 'Failed to fetch tracking data for Order #1004. Carrier API timed out.',
    date: '2026-07-10T23:15:00Z',
    isRead: true,
    link: '/help'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-1842',
    orderNumber: '#1842',
    customerName: 'Marcus Aurelius',
    customerEmail: 'marcus.aurelius@rome.net',
    date: '2026-07-02T14:32:00Z',
    amount: 289.00,
    currency: 'USD',
    paymentStatus: 'paid',
    fulfillmentStatus: 'delivered',
    riskLevel: 'low',
    items: [
      { id: 'item-1', name: 'Premium Leather Journal', quantity: 1, price: 189.00, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=150&auto=format&fit=crop&q=60' },
      { id: 'item-2', name: 'Brass Fountain Pen Set', quantity: 1, price: 100.00, image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=150&auto=format&fit=crop&q=60' }
    ],
    trackingNumber: '1Z999AA10123456784',
    carrier: 'UPS'
  },
  {
    id: 'ord-1240',
    orderNumber: '#1240',
    customerName: 'Clara Oswald',
    customerEmail: 'clara.oswald@tardis.org',
    date: '2026-06-28T09:12:00Z',
    amount: 145.50,
    currency: 'USD',
    paymentStatus: 'paid',
    fulfillmentStatus: 'delivered',
    riskLevel: 'medium',
    items: [
      { id: 'item-3', name: 'Vortex Chronograph Watch', quantity: 1, price: 145.50, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&auto=format&fit=crop&q=60' }
    ],
    trackingNumber: '784291849102',
    carrier: 'FedEx'
  },
  {
    id: 'ord-1901',
    orderNumber: '#1901',
    customerName: 'Viktor Vaughn',
    customerEmail: 'doom@villainy.com',
    date: '2026-07-10T11:45:00Z',
    amount: 950.00,
    currency: 'USD',
    paymentStatus: 'paid',
    fulfillmentStatus: 'in_transit',
    riskLevel: 'high',
    items: [
      { id: 'item-4', name: 'Titanium Mask Prototype', quantity: 1, price: 950.00, image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=150&auto=format&fit=crop&q=60' }
    ],
    trackingNumber: '784291901928',
    carrier: 'FedEx'
  },
  {
    id: 'ord-1712',
    orderNumber: '#1712',
    customerName: 'Diana Prince',
    customerEmail: 'diana@themyscira.gov',
    date: '2026-06-15T15:20:00Z',
    amount: 420.00,
    currency: 'USD',
    paymentStatus: 'paid',
    fulfillmentStatus: 'delivered',
    riskLevel: 'low',
    items: [
      { id: 'item-5', name: 'Golden Tiara Replica', quantity: 1, price: 300.00 },
      { id: 'item-6', name: 'Silver Bracers (Pair)', quantity: 1, price: 120.00 }
    ],
    trackingNumber: '1Z999AA10123459012',
    carrier: 'UPS'
  },
  {
    id: 'ord-1688',
    orderNumber: '#1688',
    customerName: 'Bruce Wayne',
    customerEmail: 'bruce@waynecorp.com',
    date: '2026-06-10T02:00:00Z',
    amount: 5200.00,
    currency: 'USD',
    paymentStatus: 'paid',
    fulfillmentStatus: 'delivered',
    riskLevel: 'low',
    items: [
      { id: 'item-7', name: 'Tactical Matte Black Utility Belt', quantity: 10, price: 520.00 }
    ],
    trackingNumber: '1Z999AA10123450007',
    carrier: 'UPS'
  },
  {
    id: 'ord-1522',
    orderNumber: '#1522',
    customerName: 'Peter Parker',
    customerEmail: 'peter.parker@dailybugle.com',
    date: '2026-05-20T18:40:00Z',
    amount: 89.90,
    currency: 'USD',
    paymentStatus: 'paid',
    fulfillmentStatus: 'delivered',
    riskLevel: 'medium',
    items: [
      { id: 'item-8', name: 'Spiderweb Fluid Refill (Pack of 3)', quantity: 1, price: 89.90 }
    ],
    trackingNumber: '48194018491',
    carrier: 'USPS'
  }
];

export const MOCK_CHARGEBACKS: Chargeback[] = [
  {
    id: 'cb-9024',
    orderId: 'ord-1842',
    orderNumber: '#1842',
    customerName: 'Marcus Aurelius',
    customerEmail: 'marcus.aurelius@rome.net',
    amount: 289.00,
    currency: 'USD',
    status: 'under_review',
    priority: 'high',
    riskScore: 12,
    deadline: '2026-07-28',
    reason: 'Unrecognized Charge',
    reasonCode: 'UA02',
    gateway: 'Stripe',
    evidenceProgress: 35,
    createdAt: '2026-07-13T18:12:00Z',
    merchantNotes: [
      'Customer order came through Stripe Radar with low risk score.',
      'Carrier logs show signature verified by household member.'
    ],
    aiRecommendation: 'Compile and submit shipping carrier delivery confirmation matching customer billing zip code. The risk profile is low and shipping signature matches customer initials.',
    confidenceScore: 94,
    aiSummary: 'This case has high likelihood of winning (94%). Shopify records show the billing profile matches shipping profile. UPS tracking confirms delivery to 12 Rome Way, Rome, NY. A signature was captured. Device IP aligns with customer billing state.',
    evidencePackage: {
      checklist: {
        invoiceMatched: true,
        trackingActive: true,
        customerReplied: false,
        termsAccepted: true
      },
      customLetter: 'We are disputing the unauthorized charge on order #1842. The customer, Marcus Aurelius, made the purchase on July 2, 2026. The package was shipped via UPS tracking number 1Z999AA10123456784 and successfully delivered on July 5, 2026, with an adult signature matching the customer location.'
    }
  },
  {
    id: 'cb-8120',
    orderId: 'ord-1240',
    orderNumber: '#1240',
    customerName: 'Clara Oswald',
    customerEmail: 'clara.oswald@tardis.org',
    amount: 145.50,
    currency: 'USD',
    status: 'draft',
    priority: 'medium',
    riskScore: 48,
    deadline: '2026-08-02',
    reason: 'Fraudulent Transaction',
    reasonCode: 'F01',
    gateway: 'Stripe',
    evidenceProgress: 96,
    createdAt: '2026-07-13T10:45:00Z',
    merchantNotes: [
      'Email thread shows customer confirmed receiving the items and thanked support.',
      'Wait, the customer claims they did not order this, but sent a review saying: "I love the vortex chronograph!"'
    ],
    aiRecommendation: 'Generate evidence package containing the email thread where the customer actively praised the product. Link the emails back to the customer profile.',
    confidenceScore: 98,
    aiSummary: 'Customer claims transaction was fraudulent. However, customer support emails from clara.oswald@tardis.org explicitly reference the order number and confirm product receipt. Including this correspondence makes the chargeback dispute win rate extremely high.',
    evidencePackage: {
      checklist: {
        invoiceMatched: true,
        trackingActive: true,
        customerReplied: true,
        termsAccepted: true
      },
      customLetter: 'We are disputing the fraudulent transaction claim. The transaction is legitimate. The customer communicated with our support desk on July 8, 2026, from the registered email (clara.oswald@tardis.org) verifying safe receipt and complete satisfaction with the Vortex Chronograph watch. Please see attached email transcripts.',
      customerEmailThreadUrl: 'email-thread.pdf',
      deliveryConfirmationUrl: 'delivery-receipt.pdf'
    }
  },
  {
    id: 'cb-7422',
    orderId: 'ord-1901',
    orderNumber: '#1901',
    customerName: 'Viktor Vaughn',
    customerEmail: 'doom@villainy.com',
    amount: 950.00,
    currency: 'USD',
    status: 'under_review',
    priority: 'high',
    riskScore: 82,
    deadline: '2026-07-18',
    reason: 'Product Not Received',
    reasonCode: 'NR01',
    gateway: 'PayPal',
    evidenceProgress: 10,
    createdAt: '2026-07-10T11:45:00Z',
    merchantNotes: [
      'High risk order. Ship date was late due to custom assembly.',
      'Shipment is in transit, but customer already filed a dispute.'
    ],
    aiRecommendation: 'Provide current FedEx tracking screenshot and ETA details. Wait for package to be marked Delivered to submit the final evidence packet, or issue delivery updates.',
    confidenceScore: 42,
    aiSummary: 'This case is low confidence (42%) because the parcel is still currently "In Transit" with FedEx. The customer opened the dispute prematurely. Evidence must show carrier logs indicating active transit with expected delivery by July 15.',
    evidencePackage: {
      checklist: {
        invoiceMatched: true,
        trackingActive: true,
        customerReplied: false,
        termsAccepted: false
      }
    }
  },
  {
    id: 'cb-6101',
    orderId: 'ord-1712',
    orderNumber: '#1712',
    customerName: 'Diana Prince',
    customerEmail: 'diana@themyscira.gov',
    amount: 420.00,
    currency: 'USD',
    status: 'won',
    priority: 'low',
    riskScore: 5,
    deadline: '2026-07-05',
    reason: 'Product Not As Described',
    reasonCode: 'ND01',
    gateway: 'Stripe',
    evidenceProgress: 100,
    evidenceSubmittedAt: '2026-06-25T10:00:00Z',
    createdAt: '2026-06-16T15:20:00Z',
    merchantNotes: [
      'Won on July 2nd.',
      'Evidence submitted: Full description, return policy showing 14-day limit, customer used item for 30 days.'
    ],
    aiRecommendation: 'Submit return policy conditions and product specifications demonstrating complete accuracy.',
    confidenceScore: 89,
    aiSummary: 'Dispute resolved in our favor. The client alleged the replica Tiara was incorrect. We submitted product specs, order logs showing standard delivery, and clear return policies demonstrating standard compliance.'
  },
  {
    id: 'cb-5510',
    orderId: 'ord-1688',
    orderNumber: '#1688',
    customerName: 'Bruce Wayne',
    customerEmail: 'bruce@waynecorp.com',
    amount: 5200.00,
    currency: 'USD',
    status: 'lost',
    priority: 'high',
    riskScore: 3,
    deadline: '2026-06-20',
    reason: 'Fraudulent Transaction',
    reasonCode: 'F01',
    gateway: 'Stripe',
    evidenceProgress: 100,
    evidenceSubmittedAt: '2026-06-12T14:30:00Z',
    createdAt: '2026-06-11T02:00:00Z',
    merchantNotes: [
      'Dispute lost. The customer claimed unauthorized usage.',
      'Large transaction, we will implement tighter Stripe Radar rules.'
    ],
    aiRecommendation: 'Review radar settings and enable 3D Secure for transactions over $1,000.',
    confidenceScore: 78,
    aiSummary: 'Dispute closed as lost. Stolen card was used. Despite delivering to the Gotham City Penthouse, the bank ruled in favor of the cardholder as no 3D-Secure verification was present.'
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Marcus Aurelius',
    email: 'marcus.aurelius@rome.net',
    phone: '+1 (555) 753-2700',
    location: 'Rome, NY, USA',
    ltv: 1250.00,
    ordersCount: 5,
    chargebacksCount: 1,
    riskScore: 12,
    refundRatio: 0,
    firstSeen: '2025-08-12T10:00:00Z',
    activities: [
      { id: 'act1', type: 'chargeback', description: 'Filed chargeback CB-9024 ($289.00)', date: '2026-07-13T18:12:00Z' },
      { id: 'act2', type: 'order', description: 'Placed Order #1842 ($289.00)', date: '2026-07-02T14:32:00Z' },
      { id: 'act3', type: 'login', description: 'Logged into Shopify storefront from NY IP address', date: '2026-07-02T14:28:00Z' }
    ]
  },
  {
    id: 'cust-2',
    name: 'Clara Oswald',
    email: 'clara.oswald@tardis.org',
    phone: '+44 20 7946 0912',
    location: 'London, UK',
    ltv: 450.75,
    ordersCount: 3,
    chargebacksCount: 1,
    riskScore: 35,
    refundRatio: 0.1,
    firstSeen: '2026-01-04T12:00:00Z',
    activities: [
      { id: 'act4', type: 'chargeback', description: 'Filed chargeback CB-8120 ($145.50)', date: '2026-07-13T10:45:00Z' },
      { id: 'act5', type: 'support', description: 'Emailed customer support confirming item receipt and liking it', date: '2026-07-08T09:12:00Z' },
      { id: 'act6', type: 'order', description: 'Placed Order #1240 ($145.50)', date: '2026-06-28T09:12:00Z' }
    ]
  },
  {
    id: 'cust-3',
    name: 'Viktor Vaughn',
    email: 'doom@villainy.com',
    phone: '+1 (555) 999-0000',
    location: 'Latveria, NY, USA',
    ltv: 2450.00,
    ordersCount: 2,
    chargebacksCount: 1,
    riskScore: 85,
    refundRatio: 0.5,
    firstSeen: '2026-04-10T14:00:00Z',
    activities: [
      { id: 'act7', type: 'chargeback', description: 'Filed chargeback CB-7422 ($950.00)', date: '2026-07-10T11:45:00Z' },
      { id: 'act8', type: 'order', description: 'Placed Order #1901 ($950.00)', date: '2026-07-10T11:40:00Z' }
    ]
  },
  {
    id: 'cust-4',
    name: 'Diana Prince',
    email: 'diana@themyscira.gov',
    phone: '+1 (555) 300-8400',
    location: 'Washington, DC, USA',
    ltv: 3420.00,
    ordersCount: 8,
    chargebacksCount: 1,
    riskScore: 5,
    refundRatio: 0,
    firstSeen: '2024-11-22T08:00:00Z',
    activities: [
      { id: 'act9', type: 'chargeback_won', description: 'Dispute CB-6101 resolved in merchant favor', date: '2026-07-02T10:00:00Z' },
      { id: 'act10', type: 'order', description: 'Placed Order #1712 ($420.00)', date: '2026-06-15T15:20:00Z' }
    ]
  },
  {
    id: 'cust-5',
    name: 'Bruce Wayne',
    email: 'bruce@waynecorp.com',
    phone: '+1 (555) 100-0000',
    location: 'Gotham, NJ, USA',
    ltv: 52000.00,
    ordersCount: 12,
    chargebacksCount: 1,
    riskScore: 3,
    refundRatio: 0,
    firstSeen: '2023-01-01T00:00:00Z',
    activities: [
      { id: 'act11', type: 'chargeback_lost', description: 'Dispute CB-5510 lost ($5,200.00)', date: '2026-06-20T12:00:00Z' },
      { id: 'act12', type: 'order', description: 'Placed Order #1688 ($5,200.00)', date: '2026-06-10T02:00:00Z' }
    ]
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    userId: 'u-1',
    userName: 'Alexander Hamilton',
    userEmail: 'alex@defender.ai',
    action: 'evidence_submitted',
    details: 'Submitted evidence package for Dispute #CB-6101 via Stripe Gateway API.',
    ipAddress: '198.51.100.42',
    date: '2026-07-13T19:30:00Z'
  },
  {
    id: 'log-2',
    userId: 'u-1',
    userName: 'Alexander Hamilton',
    userEmail: 'alex@defender.ai',
    action: 'integration_connected',
    details: 'Connected Gmail Email sync and configured keyword matching.',
    ipAddress: '198.51.100.42',
    date: '2026-07-13T10:00:00Z'
  },
  {
    id: 'log-3',
    userId: 'u-2',
    userName: 'Sarah Jenkins',
    userEmail: 'sarah@defender.ai',
    action: 'settings_updated',
    details: 'Updated workspace business logo and custom return policy rules.',
    ipAddress: '203.0.113.89',
    date: '2026-07-12T15:20:00Z'
  },
  {
    id: 'log-4',
    userId: 'u-1',
    userName: 'Alexander Hamilton',
    userEmail: 'alex@defender.ai',
    action: 'api_key_created',
    details: 'Generated new Production API Secret Key (ending in ...4xF9)',
    ipAddress: '198.51.100.42',
    date: '2026-07-11T11:00:00Z'
  }
];

export const MOCK_INVOICES = [
  { id: 'inv-3419', date: '2026-07-01', amount: 149.00, status: 'paid', plan: 'Scale Plan' },
  { id: 'inv-2904', date: '2026-06-01', amount: 149.00, status: 'paid', plan: 'Scale Plan' },
  { id: 'inv-2381', date: '2026-05-01', amount: 89.00, status: 'paid', plan: 'Growth Plan' },
  { id: 'inv-1902', date: '2026-04-01', amount: 89.00, status: 'paid', plan: 'Growth Plan' }
];
