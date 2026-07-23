import { Chargeback, Order, Customer, Integration, Notification, AuditLog, ChargebackStatus, EvidencePackage } from '../types';
import { MOCK_CHARGEBACKS, MOCK_ORDERS, MOCK_CUSTOMERS, MOCK_INTEGRATIONS, MOCK_NOTIFICATIONS, MOCK_AUDIT_LOGS, MOCK_INVOICES } from '../constants/mockData';

// Simulated delay helper
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Keep local mutable state in memory to support interactivity across routing
let chargebacks = [...MOCK_CHARGEBACKS];
let integrations = [...MOCK_INTEGRATIONS];
let notifications = [...MOCK_NOTIFICATIONS];
let auditLogs = [...MOCK_AUDIT_LOGS];

export const chargebackService = {
  async getAll(): Promise<Chargeback[]> {
    await delay(200);
    return [...chargebacks];
  },

  async getById(id: string): Promise<Chargeback | undefined> {
    await delay(150);
    const cleanId = id.toLowerCase().trim();
    return chargebacks.find(cb => 
      cb.id.toLowerCase() === cleanId || 
      (cb.caseId && cb.caseId.toLowerCase() === cleanId)
    );
  },

  async updateStatus(id: string, status: ChargebackStatus): Promise<Chargeback> {
    await delay(300);
    const cleanId = id.toLowerCase().trim();
    const index = chargebacks.findIndex(cb => cb.id.toLowerCase() === cleanId || (cb.caseId && cb.caseId.toLowerCase() === cleanId));
    if (index === -1) throw new Error('Chargeback not found');
    
    chargebacks[index] = {
      ...chargebacks[index],
      status,
      evidenceSubmittedAt: status === 'processing' ? new Date().toISOString() : chargebacks[index].evidenceSubmittedAt
    };
    return chargebacks[index];
  },

  async addNote(id: string, noteText: string): Promise<Chargeback> {
    await delay(200);
    const cleanId = id.toLowerCase().trim();
    const index = chargebacks.findIndex(cb => cb.id.toLowerCase() === cleanId || (cb.caseId && cb.caseId.toLowerCase() === cleanId));
    if (index === -1) throw new Error('Chargeback not found');

    const updatedNotes = [noteText, ...(chargebacks[index].merchantNotes || [])];
    chargebacks[index] = {
      ...chargebacks[index],
      merchantNotes: updatedNotes
    };
    return chargebacks[index];
  },

  async saveEvidence(id: string, evidence: Partial<EvidencePackage>): Promise<Chargeback> {
    await delay(400);
    const cleanId = id.toLowerCase().trim();
    const index = chargebacks.findIndex(cb => cb.id.toLowerCase() === cleanId || (cb.caseId && cb.caseId.toLowerCase() === cleanId));
    if (index === -1) throw new Error('Chargeback not found');

    const defaultChecklist = { invoiceMatched: false, trackingActive: false, customerReplied: false, termsAccepted: false };
    const currentPkg = chargebacks[index].evidencePackage || { checklist: defaultChecklist };
    const currentChecklist = currentPkg.checklist || defaultChecklist;
    
    // Recalculate progress based on checklist items and custom letters
    const checklist = {
      invoiceMatched: evidence.checklist?.invoiceMatched ?? currentChecklist.invoiceMatched ?? false,
      trackingActive: evidence.checklist?.trackingActive ?? currentChecklist.trackingActive ?? false,
      customerReplied: evidence.checklist?.customerReplied ?? currentChecklist.customerReplied ?? false,
      termsAccepted: evidence.checklist?.termsAccepted ?? currentChecklist.termsAccepted ?? false
    };
    
    let checks = 0;
    if (checklist.invoiceMatched) checks++;
    if (checklist.trackingActive) checks++;
    if (checklist.customerReplied) checks++;
    if (checklist.termsAccepted) checks++;
    
    const letterFilled = !!(evidence.customLetter || currentPkg.customLetter);
    const hasAttachments = !!(evidence.customerEmailThreadUrl || currentPkg.customerEmailThreadUrl || evidence.deliveryConfirmationUrl || currentPkg.deliveryConfirmationUrl);
    
    let baseScore = (checks / 4) * 70;
    if (letterFilled) baseScore += 15;
    if (hasAttachments) baseScore += 15;

    const progress = Math.min(Math.round(baseScore), 100);

    chargebacks[index] = {
      ...chargebacks[index],
      evidenceProgress: progress,
      evidencePackage: {
        ...currentPkg,
        ...evidence,
        checklist
      }
    };
    return chargebacks[index];
  }
};

export const orderService = {
  async getAll(): Promise<Order[]> {
    await delay(200);
    return [...MOCK_ORDERS];
  },
  
  async getById(id: string): Promise<Order | undefined> {
    await delay(100);
    const cleanId = id.toLowerCase().trim();
    return MOCK_ORDERS.find(o => 
      o.id.toLowerCase() === cleanId ||
      (o.orderId && o.orderId.toLowerCase() === cleanId) ||
      (o.orderNumber && o.orderNumber.toLowerCase() === cleanId) ||
      (o.orderNumber && o.orderNumber.toLowerCase().replace('#', '') === cleanId.replace('#', ''))
    );
  }
};

export const customerService = {
  async getAll(): Promise<Customer[]> {
    await delay(200);
    return [...MOCK_CUSTOMERS];
  },

  async getById(id: string): Promise<Customer | undefined> {
    await delay(150);
    return MOCK_CUSTOMERS.find(c => c.id === id);
  }
};

export const integrationService = {
  async getAll(): Promise<Integration[]> {
    await delay(150);
    return [...integrations];
  },

  async toggle(id: string, connect: boolean): Promise<Integration> {
    await delay(300);
    const index = integrations.findIndex(i => i.id === id);
    if (index === -1) throw new Error('Integration not found');

    integrations[index] = {
      ...integrations[index],
      status: connect ? 'connected' : 'disconnected'
    };

    // Add log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: 'u-1',
      userName: 'Alexander Hamilton',
      userEmail: 'alex@defender.ai',
      action: connect ? 'integration_connected' : 'integration_disconnected',
      details: `${connect ? 'Connected' : 'Disconnected'} ${integrations[index].name} integration.`,
      ipAddress: '198.51.100.42',
      date: new Date().toISOString()
    };
    auditLogs = [newLog, ...auditLogs];

    return integrations[index];
  }
};

export const notificationService = {
  async getAll(): Promise<Notification[]> {
    await delay(100);
    return [...notifications];
  },

  async markAsRead(id: string): Promise<Notification[]> {
    notifications = notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
    return [...notifications];
  },

  async markAllAsRead(): Promise<Notification[]> {
    notifications = notifications.map(n => ({ ...n, isRead: true }));
    return [...notifications];
  }
};

export const settingsService = {
  async getAuditLogs(): Promise<AuditLog[]> {
    await delay(150);
    return [...auditLogs];
  },

  async clearAuditLogs(): Promise<void> {
    await delay(200);
    auditLogs = [];
  }
};

export const billingService = {
  async getInvoices() {
    await delay(100);
    return [...MOCK_INVOICES];
  }
};

export const analyticsService = {
  async getSummary() {
    await delay(250);
    return {
      revenueProtected: 124950.00,
      revenueProtectedChange: 14.2,
      chargebacksWon: 84,
      chargebacksWonChange: 8.5,
      openCases: 3,
      successRate: 78.4,
      successRateChange: 2.1,
      avgResponseTime: 4.8, // in days
      avgResponseTimeChange: -12.5, // -12.5% is a decrease (good in this context)
      monthlyStats: [
        { name: 'Jan', disputes: 12, won: 9, amountSaved: 14200 },
        { name: 'Feb', disputes: 15, won: 11, amountSaved: 16500 },
        { name: 'Mar', disputes: 8, won: 6, amountSaved: 9800 },
        { name: 'Apr', disputes: 18, won: 14, amountSaved: 21500 },
        { name: 'May', disputes: 10, won: 8, amountSaved: 11200 },
        { name: 'Jun', disputes: 14, won: 11, amountSaved: 18400 },
        { name: 'Jul', disputes: 7, won: 5, amountSaved: 13350 }
      ],
      winRateTrends: [
        { name: 'Jan', rate: 75 },
        { name: 'Feb', rate: 73 },
        { name: 'Mar', rate: 75 },
        { name: 'Apr', rate: 77 },
        { name: 'May', rate: 80 },
        { name: 'Jun', rate: 78 },
        { name: 'Jul', rate: 78.4 }
      ],
      categoryBreakdown: [
        { name: 'Fraudulent', value: 45, color: '#a855f7' },
        { name: 'Unrecognized Charge', value: 25, color: '#c084fc' },
        { name: 'Product Not Received', value: 20, color: '#f43f5e' },
        { name: 'Not As Described', value: 10, color: '#eab308' }
      ]
    };
  }
};
