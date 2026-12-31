import React, { useState } from 'react';
import { Clock, CheckCircle2, FileText, Save, MessageSquare, ShoppingBag, Wrench, AlertCircle } from 'lucide-react';
import type { AppUser, DailyReport, Subscription } from '../types';

interface ClientDashboardProps {
  user: AppUser;
  subscriptions: Subscription[];
  reports: DailyReport[];
  onUpdateSop: (subscriptionId: string, sopNotes: string) => void;
}

export function ClientDashboard({
  user,
  subscriptions,
  reports,
  onUpdateSop,
}: ClientDashboardProps) {
  const mySub =
    subscriptions.find((s) => s.clientId === user.id || s.storeName === user.storeName) ??
    subscriptions[0];

  const [sopText, setSopText] = useState(mySub?.sopNotes ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  const myReports = reports.filter(
    (r) => mySub && r.subscriptionId === mySub.id && r.status === 'approved'
  );

  const handleSaveSop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mySub) return;
    onUpdateSop(mySub.id, sopText);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  if (!mySub) {
    return (
      <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
        <p className="text-slate-500">No active subscription found for your store yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Active Plan Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Status: {mySub.status.toUpperCase()}
            </span>
            <h2 className="text-2xl font-extrabold mt-2">{mySub.storeName}</h2>
            <p className="text-indigo-100 text-sm mt-0.5">
              Plan: <strong className="text-white">{mySub.planName}</strong>
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl px-4 py-3 border border-white/15">
            <div className="flex items-center gap-1.5 text-xs text-indigo-100">
              <Clock className="w-3.5 h-3.5" />
              <span>Nightly Support Window</span>
            </div>
            <div className="text-lg font-bold mt-0.5">{mySub.preferredHours}</div>
          </div>
        </div>
      </div>

      {/* Approved Daily Reports */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-lg">Daily Support Reports</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {myReports.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">
              No approved daily reports published yet.
            </div>
          ) : (
            myReports.map((rep) => (
              <div key={rep.id} className="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-base">{rep.reportDate}</span>
                    <span className="text-xs text-slate-500 ml-2">
                      Agent: {rep.agentName}
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-semibold">
                    Verified Report
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Messages</span>
                    </div>
                    <p className="text-xl font-extrabold mt-1">{rep.messagesHandled}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <ShoppingBag className="w-3.5 h-3.5 text-teal-500" />
                      <span>Orders</span>
                    </div>
                    <p className="text-xl font-extrabold mt-1">{rep.ordersConfirmed}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Wrench className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Resolved</span>
                    </div>
                    <p className="text-xl font-extrabold mt-1">{rep.issuesResolved}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                      <span>Pending</span>
                    </div>
                    <p className="text-xl font-extrabold mt-1">{rep.pendingIssues}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl">
                  {rep.summary}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Store SOP Notes */}
      <form
        onSubmit={handleSaveSop}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Store Support Guidelines (SOP)</h3>
            <p className="text-xs text-slate-500">
              Your assigned night agent reads these instructions before every shift.
            </p>
          </div>
          {savedNotice && (
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Saved!
            </span>
          )}
        </div>
        <textarea
          rows={4}
          value={sopText}
          onChange={(e) => setSopText(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Update Guidelines</span>
        </button>
      </form>
    </div>
  );
}
