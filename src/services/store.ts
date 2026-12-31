import type { NightDeskStore } from '../types';

const STORAGE_KEY = 'night_desk_store_v1';

const today = new Date().toISOString().slice(0, 10);
const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

export const DEFAULT_DEMO_USERS = {
  super_admin: {
    id: 'admin-1',
    fullName: 'Founder (Super Admin)',
    email: 'admin@nightdesk.io',
    role: 'super_admin' as const,
  },
  agent: {
    id: 'agent-1',
    fullName: 'Rafiq Hasan',
    email: 'rafiq@nightdesk.io',
    role: 'agent' as const,
  },
  client: {
    id: 'client-1',
    fullName: 'Nadia Karim',
    email: 'nadia@velvetmart.bd',
    role: 'client' as const,
    storeName: 'VelvetMart BD',
  },
};

const INITIAL_STORE: NightDeskStore = {
  plans: [
    {
      id: 'plan-starter',
      name: 'Starter Night',
      tagline: 'Ideal for growing Facebook & Instagram shops',
      priceMonthly: 6500,
      currency: 'BDT',
      hoursWindow: '10:00 PM – 02:00 AM',
      channels: ['Facebook', 'Instagram'],
      features: [
        '4 hours dedicated nightly coverage',
        'Order confirmation & basic Q&A',
        'Under 5 min average response time',
        'Morning summary daily report',
      ],
      isPopular: false,
      isActive: true,
    },
    {
      id: 'plan-growth',
      name: 'Growth Night',
      tagline: 'Our most popular full-night e-commerce desk',
      priceMonthly: 12000,
      currency: 'BDT',
      hoursWindow: '10:00 PM – 06:00 AM',
      channels: ['Facebook', 'Instagram', 'WhatsApp'],
      features: [
        '8 hours full-night dedicated agent',
        'Order confirmation, tracking & complaints',
        'Under 2 min average response time',
        'Detailed daily report with conversion metrics',
        'Custom brand tone & FAQ playbook',
      ],
      isPopular: true,
      isActive: true,
    },
    {
      id: 'plan-pro',
      name: 'Pro Commerce',
      tagline: 'For high-volume brands needing multi-channel care',
      priceMonthly: 19500,
      currency: 'BDT',
      hoursWindow: '08:00 PM – 08:00 AM',
      channels: ['Facebook', 'Instagram', 'WhatsApp', 'Website Chat'],
      features: [
        '12 hours extended overnight coverage',
        'Priority escalation & refund coordination',
        'Dedicated backup agent on every shift',
        'Live shift attendance & daily analytics',
        'Weekly strategy review with Super Admin',
      ],
      isPopular: false,
      isActive: true,
    },
  ],
  subscriptions: [
    {
      id: 'sub-1',
      clientId: 'client-1',
      planId: 'plan-growth',
      planName: 'Growth Night',
      storeName: 'VelvetMart BD',
      contactName: 'Nadia Karim',
      contactEmail: 'nadia@velvetmart.bd',
      contactPhone: '01711-223344',
      preferredHours: '10:00 PM – 06:00 AM',
      status: 'active',
      sopNotes:
        'Delivery charge: ৳70 inside Dhaka, ৳130 outside Dhaka. Use warm, polite tone. Confirm cash-on-delivery orders with phone number + full address.',
      startsAt: yesterday,
      endsAt: new Date(Date.now() + 29 * 86400000).toISOString().slice(0, 10),
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
    {
      id: 'sub-2',
      planId: 'plan-starter',
      planName: 'Starter Night',
      storeName: 'Urban Gadgets',
      contactName: 'Tanvir Ahmed',
      contactEmail: 'tanvir@urbangadgets.com',
      contactPhone: '01812-556677',
      preferredHours: '10:00 PM – 02:00 AM',
      status: 'active',
      sopNotes:
        '7-day replacement warranty on accessories. Share order confirmation SMS template after capturing name, phone, and address.',
      startsAt: yesterday,
      endsAt: new Date(Date.now() + 24 * 86400000).toISOString().slice(0, 10),
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
    {
      id: 'sub-3',
      planId: 'plan-pro',
      planName: 'Pro Commerce',
      storeName: 'GlowSkin Lab',
      contactName: 'Farhana Islam',
      contactEmail: 'farhana@glowskin.bd',
      contactPhone: '01915-889900',
      preferredHours: '08:00 PM – 08:00 AM',
      status: 'pending',
      sopNotes: 'Skincare store. Need night coverage for Messenger and WhatsApp.',
      createdAt: new Date().toISOString(),
    },
  ],
  agents: [
    {
      id: 'agent-1',
      fullName: 'Rafiq Hasan',
      email: 'rafiq@nightdesk.io',
      phone: '01755-112233',
      isActive: true,
    },
    {
      id: 'agent-2',
      fullName: 'Sadia Afrin',
      email: 'sadia@nightdesk.io',
      phone: '01866-445566',
      isActive: true,
    },
  ],
  shifts: [
    {
      id: 'shift-1',
      agentId: 'agent-1',
      agentName: 'Rafiq Hasan',
      subscriptionId: 'sub-1',
      storeName: 'VelvetMart BD',
      shiftDate: today,
      timeWindow: '10:00 PM – 06:00 AM',
      status: 'scheduled',
    },
    {
      id: 'shift-2',
      agentId: 'agent-2',
      agentName: 'Sadia Afrin',
      subscriptionId: 'sub-2',
      storeName: 'Urban Gadgets',
      shiftDate: today,
      timeWindow: '10:00 PM – 02:00 AM',
      status: 'checked_in',
      checkInAt: new Date().toISOString(),
    },
  ],
  reports: [
    {
      id: 'rep-1',
      subscriptionId: 'sub-1',
      storeName: 'VelvetMart BD',
      agentId: 'agent-1',
      agentName: 'Rafiq Hasan',
      reportDate: yesterday,
      messagesHandled: 142,
      ordersConfirmed: 28,
      issuesResolved: 19,
      pendingIssues: 2,
      summary:
        'Strong overnight traffic on winter hoodie campaign. Two courier tracking inquiries escalated for morning follow-up.',
      status: 'approved',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 'rep-2',
      subscriptionId: 'sub-2',
      storeName: 'Urban Gadgets',
      agentId: 'agent-2',
      agentName: 'Sadia Afrin',
      reportDate: today,
      messagesHandled: 89,
      ordersConfirmed: 16,
      issuesResolved: 11,
      pendingIssues: 1,
      summary:
        'Smooth shift. One warranty replacement request awaits store owner approval.',
      status: 'pending_review',
      createdAt: new Date().toISOString(),
    },
  ],
};

export function loadStore(): NightDeskStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STORE));
      return INITIAL_STORE;
    }
    return JSON.parse(raw) as NightDeskStore;
  } catch {
    return INITIAL_STORE;
  }
}

export function saveStore(store: NightDeskStore): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function formatMoney(amount: number, currency = 'BDT'): string {
  const symbol = currency === 'BDT' ? '৳' : '$';
  return `${symbol}${new Intl.NumberFormat('en-US').format(amount)}`;
}
