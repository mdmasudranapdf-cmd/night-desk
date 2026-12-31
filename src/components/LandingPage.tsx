import React, { useState } from 'react';
import {
  Moon,
  Sun,
  Check,
  Clock,
  ShieldCheck,
  FileBarChart2,
  ArrowRight,
  Sparkles,
  Headphones,
  X,
  CheckCircle2,
} from 'lucide-react';
import type { Plan } from '../types';
import { formatMoney } from '../services/store';

interface LandingPageProps {
  plans: Plan[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenLogin: () => void;
  onSubmitRequest: (req: {
    planId: string;
    planName: string;
    storeName: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    preferredHours: string;
    sopNotes: string;
  }) => void;
}

export function LandingPage({
  plans,
  theme,
  onToggleTheme,
  onOpenLogin,
  onSubmitRequest,
}: LandingPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [storeName, setStoreName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [preferredHours, setPreferredHours] = useState('');
  const [sopNotes, setSopNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activePlans = plans.filter((p) => p.isActive);

  const openModal = (plan: Plan) => {
    setSelectedPlan(plan);
    setPreferredHours(plan.hoursWindow);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    onSubmitRequest({
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      storeName: storeName.trim(),
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      preferredHours: preferredHours.trim() || selectedPlan.hoursWindow,
      sopNotes: sopNotes.trim(),
    });
    setSubmitted(true);
    setStoreName('');
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setSopNotes('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 flex items-center justify-center shadow-sm shadow-indigo-500/25">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight">Night Desk</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#how-it-works" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              How It Works
            </a>
            <a href="#plans" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Plans & Pricing
            </a>
            <a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Why Night Desk
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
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
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-colors cursor-pointer"
            >
              <span>Portal Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-teal-300 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dedicated Night-Time E-Commerce Support</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Your Business Never Sleeps,
            <span className="block bg-gradient-to-r from-teal-300 to-indigo-300 bg-clip-text text-transparent mt-1">
              Neither Does Your Support
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Turn late-night Facebook, Instagram, and WhatsApp inquiries into confirmed orders while you rest. Transparent plans, assigned night agents, and automated morning reports.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#plans"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/25 transition-all"
            >
              <span>View Plans & Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all cursor-pointer"
            >
              <span>Open Role Portal</span>
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Simple, Automated Night Support
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
            From selecting a package to reading your morning performance report — everything lives inside Night Desk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Clock,
              title: '1. Pick Your Night Window',
              desc: 'Choose a monthly subscription package that matches your store traffic and overnight coverage hours.',
            },
            {
              icon: ShieldCheck,
              title: '2. Agents Handle Your Shift',
              desc: 'Dedicated trained agents check in on time, follow your brand SOP, confirm orders, and resolve queries.',
            },
            {
              icon: FileBarChart2,
              title: '3. Wake Up to Daily Reports',
              desc: 'View verified morning reports right inside your client dashboard with messages, orders, and pending items.',
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Plans & Pricing */}
      <section
        id="plans"
        className="bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800 py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Subscription Plans & Pricing
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
              Transparent monthly packages with zero hidden fees. Request any plan online in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {activePlans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border transition-all ${
                  plan.isPopular
                    ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-lg'
                    : 'border-slate-200 dark:border-slate-800 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {plan.tagline}
                    </p>
                  </div>
                  {plan.isPopular && (
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-bold">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-5 pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold">
                      {formatMoney(plan.priceMonthly, plan.currency)}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      /month
                    </span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{plan.hoursWindow}</span>
                  </div>
                </div>

                <div className="mt-5 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Included Features
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {plan.channels.map((ch) => (
                      <span
                        key={ch}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(plan)}
                  className={`mt-6 w-full py-2.5 px-4 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    plan.isPopular
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                      : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950'
                  }`}
                >
                  Request This Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Night Desk / Footer */}
      <footer id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
          <Headphones className="w-4 h-4 text-indigo-600" />
          <span>Night Desk</span>
          <span className="font-normal text-slate-400">•</span>
          <span className="font-normal text-xs sm:text-sm">
            Your Business Never Sleeps, Neither Does Your Support
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenLogin}
          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
        >
          Client / Agent / Admin Login →
        </button>
      </footer>

      {/* Subscribe Request Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-extrabold">Request {selectedPlan.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {formatMoney(selectedPlan.priceMonthly, selectedPlan.currency)}/month • {selectedPlan.hoursWindow}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-teal-500 mx-auto" />
                <h4 className="font-bold text-lg">Request Submitted!</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Our Super Admin will review your request and assign a dedicated night agent shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Store / Brand Name *</label>
                    <input
                      required
                      type="text"
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      placeholder="e.g. VelvetMart BD"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="owner@store.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone / WhatsApp *</label>
                    <input
                      required
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Preferred Night Hours</label>
                  <input
                    type="text"
                    value={preferredHours}
                    onChange={(e) => setPreferredHours(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Store Support Notes / SOP (Optional)</label>
                  <textarea
                    rows={3}
                    value={sopNotes}
                    onChange={(e) => setSopNotes(e.target.value)}
                    placeholder="Delivery charges, return policy, or tone of voice..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm cursor-pointer"
                >
                  Submit Subscription Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
