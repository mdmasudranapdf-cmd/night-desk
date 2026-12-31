import React, { useState } from 'react';
import { Clock, Play, Square, Send, CheckCircle2, FileText } from 'lucide-react';
import type { AppUser, DailyReport, Shift, Subscription } from '../types';

interface AgentDashboardProps {
  user: AppUser;
  shifts: Shift[];
  subscriptions: Subscription[];
  reports: DailyReport[];
  onToggleShiftStatus: (shiftId: string, nextStatus: 'checked_in' | 'completed') => void;
  onSubmitReport: (report: Omit<DailyReport, 'id' | 'status' | 'createdAt'>) => void;
}

export function AgentDashboard({
  user,
  shifts,
  subscriptions,
  reports,
  onToggleShiftStatus,
  onSubmitReport,
}: AgentDashboardProps) {
  const myShifts = shifts.filter((s) => s.agentId === user.id);
  const myReports = reports.filter((r) => r.agentId === user.id);

  const [selectedSubId, setSelectedSubId] = useState(
    myShifts[0]?.subscriptionId ?? subscriptions[0]?.id ?? ''
  );
  const [messagesHandled, setMessagesHandled] = useState('0');
  const [ordersConfirmed, setOrdersConfirmed] = useState('0');
  const [issuesResolved, setIssuesResolved] = useState('0');
  const [pendingIssues, setPendingIssues] = useState('0');
  const [summary, setSummary] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sub = subscriptions.find((s) => s.id === selectedSubId);
    if (!sub || !summary.trim()) return;

    onSubmitReport({
      subscriptionId: sub.id,
      storeName: sub.storeName,
      agentId: user.id,
      agentName: user.fullName,
      reportDate: new Date().toISOString().slice(0, 10),
      messagesHandled: Number(messagesHandled) || 0,
      ordersConfirmed: Number(ordersConfirmed) || 0,
      issuesResolved: Number(issuesResolved) || 0,
      pendingIssues: Number(pendingIssues) || 0,
      summary: summary.trim(),
    });

    setMessagesHandled('0');
    setOrdersConfirmed('0');
    setIssuesResolved('0');
    setPendingIssues('0');
    setSummary('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Assigned Shifts */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <Clock className="w-5 h-5 text-teal-600" />
          <h3 className="font-bold text-lg">My Assigned Shifts</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {myShifts.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">
              No shifts assigned to you right now.
            </div>
          ) : (
            myShifts.map((shift) => {
              const sub = subscriptions.find((s) => s.id === shift.subscriptionId);
              return (
                <div key={shift.id} className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-base">{shift.storeName}</h4>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            shift.status === 'checked_in'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : shift.status === 'completed'
                              ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {shift.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {shift.shiftDate} • {shift.timeWindow}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {shift.status === 'scheduled' && (
                        <button
                          type="button"
                          onClick={() => onToggleShiftStatus(shift.id, 'checked_in')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Check In</span>
                        </button>
                      )}
                      {shift.status === 'checked_in' && (
                        <button
                          type="button"
                          onClick={() => onToggleShiftStatus(shift.id, 'completed')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                        >
                          <Square className="w-3.5 h-3.5" />
                          <span>Check Out</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {sub?.sopNotes && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        Store SOP:{' '}
                      </span>
                      {sub.sopNotes}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Submit Daily Report */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleReportSubmit}
          className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">Submit Daily Shift Report</h3>
            {submitted && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" /> Sent for Review
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Client Store</label>
            <select
              value={selectedSubId}
              onChange={(e) => setSelectedSubId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              {subscriptions
                .filter((s) => s.status === 'active')
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.storeName}
                  </option>
                ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Messages Handled</label>
              <input
                type="number"
                min="0"
                value={messagesHandled}
                onChange={(e) => setMessagesHandled(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Orders Confirmed</label>
              <input
                type="number"
                min="0"
                value={ordersConfirmed}
                onChange={(e) => setOrdersConfirmed(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Issues Resolved</label>
              <input
                type="number"
                min="0"
                value={issuesResolved}
                onChange={(e) => setIssuesResolved(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Pending Issues</label>
              <input
                type="number"
                min="0"
                value={pendingIssues}
                onChange={(e) => setPendingIssues(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Shift Summary *</label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Summarize tonight's traffic, key orders, and escalations..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Submit Report to Super Admin</span>
          </button>
        </form>

        {/* My Submitted Reports */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-lg">My Submitted Reports</h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {myReports.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-sm">
                No reports submitted yet.
              </div>
            ) : (
              myReports.map((r) => (
                <div key={r.id} className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{r.storeName}</span>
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
                    {r.reportDate} • {r.messagesHandled} msgs • {r.ordersConfirmed} orders
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{r.summary}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
