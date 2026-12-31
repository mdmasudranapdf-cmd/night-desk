import React, { useState } from 'react';
import {
  Users,
  Clock,
  FileCheck,
  CreditCard,
  Plus,
  Check,
  X,
  Trash2,
} from 'lucide-react';
import type {
  AgentProfile,
  DailyReport,
  NightDeskStore,
  Plan,
  ReportStatus,
  SubscriptionStatus,
} from '../types';
import { formatMoney } from '../services/store';

interface AdminDashboardProps {
  store: NightDeskStore;
  onUpdateSubscriptionStatus: (id: string, status: SubscriptionStatus) => void;
  onUpdateReportStatus: (id: string, status: ReportStatus) => void;
  onAssignShift: (shift: {
    agentId: string;
    subscriptionId: string;
    shiftDate: string;
    timeWindow: string;
  }) => void;
  onAddPlan: (plan: Omit<Plan, 'id'>) => void;
  onDeletePlan: (planId: string) => void;
  onAddAgent: (agent: Omit<AgentProfile, 'id'>) => void;
}

type AdminTab = 'overview' | 'clients' | 'shifts' | 'reports' | 'plans';

export function AdminDashboard({
  store,
  onUpdateSubscriptionStatus,
  onUpdateReportStatus,
  onAssignShift,
  onAddPlan,
  onDeletePlan,
  onAddAgent,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('overview');

  // Shift form state
  const [shiftAgentId, setShiftAgentId] = useState(store.agents[0]?.id ?? '');
  const [shiftSubId, setShiftSubId] = useState(
    store.subscriptions.find((s) => s.status === 'active')?.id ??
      store.subscriptions[0]?.id ??
      ''
  );
  const [shiftDate, setShiftDate] = useState(new Date().toISOString().slice(0, 10));
  const [shiftWindow, setShiftWindow] = useState('10:00 PM – 06:00 AM');

  // New agent state
  const [agentName, setAgentName] = useState('');
  const [agentEmail, setAgentEmail] = useState('');
  const [agentPhone, setAgentPhone] = useState('');

  // New plan state
  const [planName, setPlanName] = useState('');
  const [planTagline, setPlanTagline] = useState('');
  const [planPrice, setPlanPrice] = useState('');
  const [planHours, setPlanHours] = useState('10:00 PM – 06:00 AM');
  const [planFeatures, setPlanFeatures] = useState('');

  const activeClients = store.subscriptions.filter((s) => s.status === 'active');
  const pendingRequests = store.subscriptions.filter((s) => s.status === 'pending');
  const pendingReports = store.reports.filter((r) => r.status === 'pending_review');
  const onDutyAgents = store.shifts.filter((s) => s.status === 'checked_in').length;
  const estRevenue = activeClients.reduce((sum, s) => {
    const p = store.plans.find((pl) => pl.id === s.planId);
    return sum + (p?.priceMonthly ?? 0);
  }, 0);

  const handleShiftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shiftAgentId || !shiftSubId) return;
    onAssignShift({
      agentId: shiftAgentId,
      subscriptionId: shiftSubId,
      shiftDate,
      timeWindow: shiftWindow,
    });
  };

  const handleAgentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentName.trim() || !agentEmail.trim()) return;
    onAddAgent({
      fullName: agentName.trim(),
      email: agentEmail.trim(),
      phone: agentPhone.trim(),
      isActive: true,
    });
    setAgentName('');
    setAgentEmail('');
    setAgentPhone('');
  };

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName.trim() || !planPrice) return;
    onAddPlan({
      name: planName.trim(),
      tagline: planTagline.trim() || 'Dedicated night support package',
      priceMonthly: Number(planPrice) || 0,
      currency: 'BDT',
      hoursWindow: planHours.trim(),
      channels: ['Facebook', 'Instagram', 'WhatsApp'],
      features: planFeatures
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      isPopular: false,
      isActive: true,
    });
    setPlanName('');
    setPlanTagline('');
    setPlanPrice('');
    setPlanFeatures('');
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'clients', label: `Clients (${store.subscriptions.length})` },
    { id: 'shifts', label: `Agents & Shifts` },
    { id: 'reports', label: `Reports (${pendingReports.length})` },
    { id: 'plans', label: 'Plans & Pricing' },
  ];

  return (
    <div className="space-y-6">
      {/* Sub Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              tab === t.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Active Clients</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-extrabold mt-2">{activeClients.length}</p>
          <p className="text-xs text-amber-600 mt-0.5">{pendingRequests.length} pending requests</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>On-Duty Agents</span>
            <Clock className="w-4 h-4 text-teal-500" />
          </div>
          <p className="text-2xl font-extrabold mt-2">{onDutyAgents}</p>
          <p className="text-xs text-slate-400 mt-0.5">{store.agents.length} total agents</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pending Reports</span>
            <FileCheck className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold mt-2">{pendingReports.length}</p>
          <p className="text-xs text-slate-400 mt-0.5">{store.reports.length} total reports</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Est. Monthly Revenue</span>
            <CreditCard className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold mt-2 text-emerald-600 dark:text-emerald-400">
            {formatMoney(estRevenue)}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">Active subscriptions</p>
        </div>
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
            <h3 className="font-bold mb-3">Pending Subscription Requests</h3>
            {pendingRequests.length === 0 ? (
              <p className="text-sm text-slate-500">All requests reviewed.</p>
            ) : (
              <div className="space-y-3">
                {pendingRequests.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-sm">{s.storeName}</p>
                      <p className="text-xs text-slate-500">
                        {s.planName} • {s.contactName} ({s.contactPhone})
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateSubscriptionStatus(s.id, 'active')}
                        className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                        title="Approve"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateSubscriptionStatus(s.id, 'rejected')}
                        className="p-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                        title="Reject"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
            <h3 className="font-bold mb-3">Reports Awaiting Approval</h3>
            {pendingReports.length === 0 ? (
              <p className="text-sm text-slate-500">No reports waiting for review.</p>
            ) : (
              <div className="space-y-3">
                {pendingReports.map((r: DailyReport) => (
                  <div
                    key={r.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{r.storeName}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateReportStatus(r.id, 'approved')}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Approve & Publish
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">
                      {r.agentName} • {r.messagesHandled} msgs • {r.ordersConfirmed} orders
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{r.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Clients Tab */}
      {tab === 'clients' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300">
              <tr>
                <th className="px-5 py-3 font-semibold">Store</th>
                <th className="px-5 py-3 font-semibold">Contact</th>
                <th className="px-5 py-3 font-semibold">Plan</th>
                <th className="px-5 py-3 font-semibold">Hours</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {store.subscriptions.map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-3.5 font-bold">{s.storeName}</td>
                  <td className="px-5 py-3.5">
                    <div>{s.contactName}</div>
                    <div className="text-xs text-slate-500">{s.contactPhone}</div>
                  </td>
                  <td className="px-5 py-3.5">{s.planName}</td>
                  <td className="px-5 py-3.5 text-xs">{s.preferredHours}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        s.status === 'active'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : s.status === 'pending'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    {s.status !== 'active' && (
                      <button
                        type="button"
                        onClick={() => onUpdateSubscriptionStatus(s.id, 'active')}
                        className="text-xs font-semibold text-emerald-600 hover:underline cursor-pointer"
                      >
                        Activate
                      </button>
                    )}
                    {s.status === 'active' && (
                      <button
                        type="button"
                        onClick={() => onUpdateSubscriptionStatus(s.id, 'paused')}
                        className="text-xs font-semibold text-amber-600 hover:underline cursor-pointer"
                      >
                        Pause
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Shifts & Agents Tab */}
      {tab === 'shifts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleShiftSubmit}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3.5"
            >
              <h3 className="font-bold">Assign New Night Shift</h3>
              <select
                value={shiftAgentId}
                onChange={(e) => setShiftAgentId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {store.agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.fullName}
                  </option>
                ))}
              </select>
              <select
                value={shiftSubId}
                onChange={(e) => setShiftSubId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {store.subscriptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.storeName}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={shiftDate}
                onChange={(e) => setShiftDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                type="text"
                value={shiftWindow}
                onChange={(e) => setShiftWindow(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
              >
                Assign Shift
              </button>
            </form>

            <form
              onSubmit={handleAgentSubmit}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3"
            >
              <h3 className="font-bold">Add Support Agent</h3>
              <input
                required
                placeholder="Agent full name"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                required
                type="email"
                placeholder="agent@nightdesk.io"
                value={agentEmail}
                onChange={(e) => setAgentEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                placeholder="Phone number"
                value={agentPhone}
                onChange={(e) => setAgentPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Agent
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 font-bold">
              Scheduled Shifts
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {store.shifts.map((sh) => (
                <div key={sh.id} className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-sm">{sh.storeName}</p>
                    <p className="text-xs text-slate-500">
                      {sh.agentName} • {sh.shiftDate} • {sh.timeWindow}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      sh.status === 'checked_in'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {sh.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reports Tab */}
      {tab === 'reports' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {store.reports.map((r) => (
            <div key={r.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{r.storeName}</span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      r.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {r.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {r.reportDate} • Agent: {r.agentName} • {r.messagesHandled} msgs • {r.ordersConfirmed} orders • {r.issuesResolved} resolved
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{r.summary}</p>
              </div>
              {r.status !== 'approved' && (
                <button
                  type="button"
                  onClick={() => onUpdateReportStatus(r.id, 'approved')}
                  className="shrink-0 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  Approve & Publish
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Plans Tab */}
      {tab === 'plans' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handlePlanSubmit}
            className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3"
          >
            <h3 className="font-bold">Create Subscription Plan</h3>
            <input
              required
              placeholder="Plan name (e.g. Weekend Night)"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
            <input
              placeholder="Short tagline"
              value={planTagline}
              onChange={(e) => setPlanTagline(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
            <input
              required
              type="number"
              placeholder="Monthly price (BDT)"
              value={planPrice}
              onChange={(e) => setPlanPrice(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
            <input
              placeholder="Hours window (e.g. 10:00 PM – 06:00 AM)"
              value={planHours}
              onChange={(e) => setPlanHours(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Features (one per line)"
              value={planFeatures}
              onChange={(e) => setPlanFeatures(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm resize-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
            >
              Add Plan
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {store.plans.map((p) => (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-bold text-base">
                    {p.name}{' '}
                    <span className="text-indigo-600 dark:text-indigo-400">
                      {formatMoney(p.priceMonthly, p.currency)}/mo
                    </span>
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{p.hoursWindow} • {p.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeletePlan(p.id)}
                  className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  title="Delete plan"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
