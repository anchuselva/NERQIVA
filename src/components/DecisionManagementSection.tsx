import React, { useState } from 'react';
import {
  FileSearch,
  GitBranch,
  CheckSquare,
  TrendingUp,
  History,
  UserCheck,
  Calendar,
  Flag,
  Target,
} from 'lucide-react';

const STAGES = [
  {
    id: 'obs',
    label: 'Analytical Observation',
    icon: FileSearch,
    code: 'OBS-302',
    date: '2026-12-10',
    note: 'Mid-tier renewal cohort shows gradual retention softness over three consecutive reporting periods (88.5% vs. 92.0% target).',
  },
  {
    id: 'dec',
    label: 'Management Decision',
    icon: GitBranch,
    code: 'DEC-1024',
    date: '2026-12-11',
    note: 'Leadership approved a structured 90-day pre-renewal executive review protocol for all mid-tier accounts.',
  },
  {
    id: 'act',
    label: 'Assigned Action',
    icon: CheckSquare,
    code: 'ACT-401',
    date: '2026-12-12',
    note: 'Account Management Lead assigned to schedule executive renewal reviews and track cohort risk indicators.',
  },
  {
    id: 'rev',
    label: 'Progress Review',
    icon: TrendingUp,
    code: 'REV-Q1',
    date: '2026-12-16',
    note: '68% of targeted mid-tier accounts have scheduled Q1 executive reviews; onboarding milestones aligned.',
  },
  {
    id: 'hist',
    label: 'Decision History',
    icon: History,
    code: 'LOG-2026',
    date: 'Ongoing',
    note: 'Full record preserved with linked KPIs, supporting dataset snapshot, and follow-up outcomes for future audits.',
  },
];

export const DecisionManagementSection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState(1);

  return (
    <section id="decision-management" className="nq-dark-section py-20 lg:py-28 text-white relative overflow-hidden">
      <div className="nq-grid-pattern pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#9A86F8]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A86F8]">
              Decision Management
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15]">
            Keep Every Business Decision Connected to Its Evidence.
          </h2>
          <p className="text-base text-[#B5C0D8]">
            Trace every management decision back to its supporting KPIs and analytical observations, then monitor
            assigned follow-up actions through completion.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const active = idx === selectedStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStage(idx)}
                className={`rounded-2xl p-4 text-left border transition-all cursor-pointer ${
                  active
                    ? 'border-[#35C6DE] bg-[#35C6DE]/15 shadow-lg shadow-[#35C6DE]/10'
                    : 'border-white/10 bg-[#141B34]/80 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                      active ? 'bg-[#35C6DE] text-[#101629]' : 'bg-white/8 text-[#9A86F8]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono-num text-[10px] text-[#929CB3]">{stage.code}</span>
                </div>
                <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug">
                  {stage.label}
                </p>
                <p className="mt-1 font-mono-num text-[10px] text-[#35C6DE]">{stage.date}</p>
              </button>
            );
          })}
        </div>

        <div className="glass-dark rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#655BFA]/25 border border-[#655BFA]/50 px-3 py-1 font-mono-num text-xs font-bold text-[#C4BAFF]">
                DEC-1024
              </span>
              <span className="rounded-full bg-rose-500/20 border border-rose-500/35 px-3 py-1 text-xs font-semibold text-rose-200 inline-flex items-center gap-1">
                <Flag className="h-3 w-3" /> Priority: Critical
              </span>
              <span className="rounded-full bg-[#35C6DE]/15 border border-[#35C6DE]/35 px-3 py-1 text-xs font-semibold text-[#35C6DE]">
                Status: In Progress (68%)
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                DEC-1024 &ndash; Review Customer Retention Strategy
              </h3>
              <p className="mt-2 text-sm text-[#C7D0E6] leading-relaxed">
                Establish structured 90-day pre-renewal executive reviews for mid-tier accounts and align onboarding
                milestones with quarterly retention KPI targets.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-[#0D1325]/90 p-4 border border-white/8 flex items-start gap-3">
                <Target className="h-4 w-4 text-[#35C6DE] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#929CB3]">Related KPI</p>
                  <p className="font-semibold text-white mt-0.5">Customer Retention (88.5% vs 92% Target)</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#0D1325]/90 p-4 border border-white/8 flex items-start gap-3">
                <UserCheck className="h-4 w-4 text-[#9A86F8] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#929CB3]">Responsible Manager &amp; Department</p>
                  <p className="font-semibold text-white mt-0.5">Director of Customer Success &bull; Customer Success</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#0D1325]/90 p-4 border border-white/8 flex items-start gap-3">
                <Calendar className="h-4 w-4 text-[#3978F6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#929CB3]">Decision Date</p>
                  <p className="font-mono-num font-semibold text-white mt-0.5">2026-12-11</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#0D1325]/90 p-4 border border-white/8 flex items-start gap-3">
                <CheckSquare className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#929CB3]">Follow-up Action</p>
                  <p className="font-semibold text-white mt-0.5">Launch Q1 Account Health &amp; Renewal Cadence</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#0D1325]/90 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#35C6DE]">
                Stage {selectedStage + 1} of 5 &bull; {STAGES[selectedStage].label}
              </span>
              <span className="font-mono-num text-xs text-[#929CB3]">{STAGES[selectedStage].code}</span>
            </div>

            <p className="text-sm text-[#D6DDF0] leading-relaxed">{STAGES[selectedStage].note}</p>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#929CB3]">Follow-up Progress Status</span>
                <span className="font-mono-num font-bold text-[#35C6DE]">68% Complete</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#655BFA] via-[#3978F6] to-[#35C6DE]" />
              </div>
            </div>

            <div className="rounded-xl bg-[#655BFA]/12 border border-[#655BFA]/30 p-3.5 text-xs text-[#C7D0E6]">
              <p className="font-semibold text-white mb-1">Related Analytical Observation</p>
              <p>
                OBS-302: Mid-tier renewal cohort shows gradual retention softness over three reporting periods.
              </p>
            </div>

            <p className="text-[11px] text-[#929CB3]">
              Illustrative decision workflow example demonstrating evidence-to-action traceability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
