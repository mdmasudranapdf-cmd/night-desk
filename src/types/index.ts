export type UserRole = 'super_admin' | 'agent' | 'client';

export interface AppUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  storeName?: string;
}

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  currency: string;
  hoursWindow: string;
  channels: string[];
  features: string[];
  isPopular: boolean;
  isActive: boolean;
}

export type SubscriptionStatus = 'pending' | 'active' | 'paused' | 'rejected';

export interface Subscription {
  id: string;
  clientId?: string;
  planId: string;
  planName: string;
  storeName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  preferredHours: string;
  status: SubscriptionStatus;
  sopNotes: string;
  startsAt?: string;
  endsAt?: string;
  createdAt: string;
}

export interface AgentProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  isActive: boolean;
}

export type ShiftStatus = 'scheduled' | 'checked_in' | 'completed';

export interface Shift {
  id: string;
  agentId: string;
  agentName: string;
  subscriptionId: string;
  storeName: string;
  shiftDate: string; // YYYY-MM-DD
  timeWindow: string;
  status: ShiftStatus;
  checkInAt?: string;
  checkOutAt?: string;
}

export type ReportStatus = 'pending_review' | 'approved' | 'needs_revision';

export interface DailyReport {
  id: string;
  subscriptionId: string;
  storeName: string;
  agentId: string;
  agentName: string;
  reportDate: string;
  messagesHandled: number;
  ordersConfirmed: number;
  issuesResolved: number;
  pendingIssues: number;
  summary: string;
  status: ReportStatus;
  adminNote?: string;
  createdAt: string;
}

export interface NightDeskStore {
  plans: Plan[];
  subscriptions: Subscription[];
  agents: AgentProfile[];
  shifts: Shift[];
  reports: DailyReport[];
}
