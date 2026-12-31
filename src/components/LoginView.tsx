import { Headphones, Shield, UserCheck, Store, ArrowLeft } from 'lucide-react';
import type { AppUser } from '../types';
import { DEFAULT_DEMO_USERS } from '../services/store';

interface LoginViewProps {
  onLogin: (user: AppUser) => void;
  onBack: () => void;
}

export function LoginView({ onLogin, onBack }: LoginViewProps) {
  const roles = [
    {
      user: DEFAULT_DEMO_USERS.super_admin,
      title: 'Super Admin',
      subtitle: 'Monitor everything, manage plans, clients, shifts & reports',
      icon: Shield,
      accent: 'from-indigo-600 to-violet-600',
    },
    {
      user: DEFAULT_DEMO_USERS.agent,
      title: 'Support Agent',
      subtitle: 'View assigned night shifts, check in/out & submit daily reports',
      icon: UserCheck,
      accent: 'from-teal-600 to-emerald-600',
    },
    {
      user: DEFAULT_DEMO_USERS.client,
      title: 'Client (Store Owner)',
      subtitle: 'Track active plan, read approved daily reports & update SOP notes',
      icon: Store,
      accent: 'from-sky-600 to-blue-600',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-4 text-white">
      <div className="w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Plans & Pricing</span>
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center">
            <Headphones className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Night Desk Portal</h1>
            <p className="text-xs text-slate-300">
              Select your role to enter the workspace
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {roles.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.user.role}
                type="button"
                onClick={() => onLogin(item.user)}
                className="w-full text-left p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 transition-all flex items-center gap-4 group cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center shrink-0 shadow-md`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-base text-white group-hover:text-teal-300 transition-colors">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                    {item.subtitle}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 font-mono">
                    {item.user.email}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
