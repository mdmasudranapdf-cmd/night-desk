import { useEffect, useState } from 'react';
import { Headphones, LogOut, Moon, Sun } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { LoginView } from './components/LoginView';
import { ClientDashboard } from './components/ClientDashboard';
import { AgentDashboard } from './components/AgentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { loadStore, saveStore } from './services/store';
import type {
  AgentProfile,
  AppUser,
  DailyReport,
  NightDeskStore,
  Plan,
  ReportStatus,
  SubscriptionStatus,
} from './types';

type ViewMode = 'landing' | 'login' | 'portal';

export default function App() {
  const [store, setStore] = useState<NightDeskStore>(() => loadStore());
  const [user, setUser] = useState<AppUser | null>(null);
  const [view, setView] = useState<ViewMode>('landing');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('night_desk_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('night_desk_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const handleLogin = (selectedUser: AppUser) => {
    setUser(selectedUser);
    setView('portal');
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  const handleSubscriptionRequest = (req: {
    planId: string;
    planName: string;
    storeName: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    preferredHours: string;
    sopNotes: string;
  }) => {
    setStore((prev) => ({
      ...prev,
      subscriptions: [
        {
          id: `sub-${Date.now()}`,
          ...req,
          status: 'pending',
          createdAt: new Date().toISOString(),
        },
        ...prev.subscriptions,
      ],
    }));
  };

  const handleUpdateSubscriptionStatus = (id: string, status: SubscriptionStatus) => {
    setStore((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((s) =>
        s.id === id ? { ...s, status } : s
      ),
    }));
  };

  const handleUpdateSop = (subscriptionId: string, sopNotes: string) => {
    setStore((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((s) =>
        s.id === subscriptionId ? { ...s, sopNotes } : s
      ),
    }));
  };

  const handleToggleShiftStatus = (
    shiftId: string,
    nextStatus: 'checked_in' | 'completed'
  ) => {
    const now = new Date().toISOString();
    setStore((prev) => ({
      ...prev,
      shifts: prev.shifts.map((sh) =>
        sh.id === shiftId
          ? {
              ...sh,
              status: nextStatus,
              checkInAt: nextStatus === 'checked_in' ? now : sh.checkInAt,
              checkOutAt: nextStatus === 'completed' ? now : sh.checkOutAt,
            }
          : sh
      ),
    }));
  };

  const handleSubmitReport = (
    report: Omit<DailyReport, 'id' | 'status' | 'createdAt'>
  ) => {
    setStore((prev) => ({
      ...prev,
      reports: [
        {
          ...report,
          id: `rep-${Date.now()}`,
          status: 'pending_review',
          createdAt: new Date().toISOString(),
        },
        ...prev.reports,
      ],
    }));
  };

  const handleUpdateReportStatus = (id: string, status: ReportStatus) => {
    setStore((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
  };

  const handleAssignShift = (shift: {
    agentId: string;
    subscriptionId: string;
    shiftDate: string;
    timeWindow: string;
  }) => {
    const agent = store.agents.find((a) => a.id === shift.agentId);
    const sub = store.subscriptions.find((s) => s.id === shift.subscriptionId);
    if (!agent || !sub) return;
    setStore((prev) => ({
      ...prev,
      shifts: [
        {
          id: `shift-${Date.now()}`,
          agentId: agent.id,
          agentName: agent.fullName,
          subscriptionId: sub.id,
          storeName: sub.storeName,
          shiftDate: shift.shiftDate,
          timeWindow: shift.timeWindow,
          status: 'scheduled',
        },
        ...prev.shifts,
      ],
    }));
  };

  const handleAddPlan = (plan: Omit<Plan, 'id'>) => {
    setStore((prev) => ({
      ...prev,
      plans: [{ ...plan, id: `plan-${Date.now()}` }, ...prev.plans],
    }));
  };

  const handleDeletePlan = (planId: string) => {
    setStore((prev) => ({
      ...prev,
      plans: prev.plans.filter((p) => p.id !== planId),
    }));
  };

  const handleAddAgent = (agent: Omit<AgentProfile, 'id'>) => {
    setStore((prev) => ({
      ...prev,
      agents: [{ ...agent, id: `agent-${Date.now()}` }, ...prev.agents],
    }));
  };

  if (view === 'landing') {
    return (
      <LandingPage
        plans={store.plans}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenLogin={() => setView('login')}
        onSubmitRequest={handleSubscriptionRequest}
      />
    );
  }

  if (view === 'login' || !user) {
    return <LoginView onLogin={handleLogin} onBack={() => setView('landing')} />;
  }

  const roleBadge =
    user.role === 'super_admin'
      ? 'Super Admin'
      : user.role === 'agent'
      ? 'Agent'
      : 'Client';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Portal Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 flex items-center justify-center">
            <Headphones className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-tight">Night Desk</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {roleBadge}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {user.fullName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {user.role === 'super_admin' && (
          <AdminDashboard
            store={store}
            onUpdateSubscriptionStatus={handleUpdateSubscriptionStatus}
            onUpdateReportStatus={handleUpdateReportStatus}
            onAssignShift={handleAssignShift}
            onAddPlan={handleAddPlan}
            onDeletePlan={handleDeletePlan}
            onAddAgent={handleAddAgent}
          />
        )}
        {user.role === 'agent' && (
          <AgentDashboard
            user={user}
            shifts={store.shifts}
            subscriptions={store.subscriptions}
            reports={store.reports}
            onToggleShiftStatus={handleToggleShiftStatus}
            onSubmitReport={handleSubmitReport}
          />
        )}
        {user.role === 'client' && (
          <ClientDashboard
            user={user}
            subscriptions={store.subscriptions}
            reports={store.reports}
            onUpdateSop={handleUpdateSop}
          />
        )}
      </main>
    </div>
  );
}
