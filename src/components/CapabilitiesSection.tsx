import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Database,
  Target,
  BarChart3,
  GitBranch,
} from 'lucide-react';

interface CapabilityItem {
  code: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  visualType: 'datasets' | 'kpis' | 'analytics' | 'decisions';
}

const CAPABILITIES: CapabilityItem[] = [
  {
    code: 'FEATURE 01',
    title: 'Business Metrics & Dataset Management',
    description:
      'Maintain structured business information and organize the indicators that matter to your organization.',
    icon: Database,
    visualType: 'datasets',
    features: [
      'Business metric management',
      'Dataset organization',
      'Manual data entry',
      'Dataset uploads',
      'Metric categorization',
      'Data source references',
      'Reporting period management',
      'Historical records',
    ],
  },
  {
    code: 'FEATURE 02',
    title: 'KPI & Performance Management',
    description:
      'Define consistent performance indicators and monitor progress against organizational targets.',
    icon: Target,
    visualType: 'kpis',
    features: [
      'Custom KPI definitions',
      'KPI categories',
      'Performance targets',
      'Actual value tracking',
      'Target comparisons',
      'Department-level KPIs',
      'Historical KPI records',
      'Performance status indicators',
    ],
  },
  {
    code: 'FEATURE 03',
    title: 'Business Analysis & Dashboards',
    description:
      'Review business performance through organized analytical observations and interactive dashboards.',
    icon: BarChart3,
    visualType: 'analytics',
    features: [
      'Business performance dashboards',
      'Department comparisons',
      'Historical trend analysis',
      'Analytical observations',
      'Performance reports',
      'Metric comparisons',
      'Reporting period filters',
      'Business insight documentation',
    ],
  },
  {
    code: 'FEATURE 04',
    title: 'Decision & Action Management',
    description:
      'Connect analytical findings with documented management decisions and follow-up activities.',
    icon: GitBranch,
    visualType: 'decisions',
    features: [
      'Decision documentation',
      'Decision categorization',
      'Related KPI references',
      'Analytical observation references',
      'Decision history',
      'Action assignment',
      'Responsible person tracking',
      'Follow-up progress & completion status',
    ],
  },
];

const CapabilityVisual: React.FC<{ type: CapabilityItem['visualType'] }> = ({ type }) => {
  if (type === 'datasets') {
    return (
      <div className="rounded-2xl bg-[#101629] p-4 text-white border border-white/10">
        <div className="flex items-center justify-between text-[10px] text-[#929CB3] mb-3">
          <span className="font-semibold text-white">Structured Datasets</span>
          <span className="rounded-full bg-[#35C6DE]/15 px-2 py-0.5 text-[#35C6DE]">Q4 2026</span>
        </div>
        <div className="space-y-2 text-[11px]">
          {[
            { name: 'Financial Performance', dept: 'Finance', val: '$2.4M', date: 'Dec 14' },
            { name: 'Sales Performance', dept: 'Sales', val: '21.8%', date: 'Dec 15' },
            { name: 'Customer Metrics', dept: 'Success', val: '88.5%', date: 'Dec 12' },
          ].map((row) => (
            <div
              key={row.name}
              className="grid grid-cols-12 items-center rounded-xl bg-white/5 px-2.5 py-2 border border-white/5"
            >
              <span className="col-span-5 font-medium text-white truncate">{row.name}</span>
              <span className="col-span-3 text-[#929CB3] truncate">{row.dept}</span>
              <span className="col-span-2 font-mono-num text-[#35C6DE] text-right">{row.val}</span>
              <span className="col-span-2 text-[#929CB3] text-right">{row.date}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'kpis') {
    return (
      <div className="rounded-2xl bg-[#101629] p-4 text-white border border-white/10 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-white/5 p-2.5 border border-white/8">
            <p className="text-[10px] text-[#929CB3]">Revenue Growth</p>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono-num text-base font-bold text-white">16.4%</span>
              <span className="text-[10px] text-emerald-400">Target 15%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE]" />
            </div>
          </div>
          <div className="rounded-xl bg-white/5 p-2.5 border border-white/8">
            <p className="text-[10px] text-[#929CB3]">Customer Retention</p>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono-num text-base font-bold text-white">88.5%</span>
              <span className="text-[10px] text-amber-300">Target 92%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
              <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-amber-400 to-[#9A86F8]" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-[#655BFA]/15 px-3 py-2 border border-[#655BFA]/30 text-[10px]">
          <span className="text-[#D6DDF0]">Department KPIs Tracked</span>
          <span className="font-mono-num font-bold text-white">48 Active Indicators</span>
        </div>
      </div>
    );
  }

  if (type === 'analytics') {
    return (
      <div className="rounded-2xl bg-[#101629] p-4 text-white border border-white/10 space-y-3">
        <div className="flex items-end justify-between gap-2 h-20 pt-2 px-1">
          {[52, 64, 60, 76, 84, 92].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-[#3978F6] to-[#35C6DE]"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-white/5 p-2.5 border border-white/10">
          <p className="text-[9px] font-mono-num uppercase text-[#35C6DE]">OBS-301 • Documented Observation</p>
          <p className="mt-0.5 text-[11px] text-[#D6DDF0] leading-snug">
            Sales conversion decreased compared with the previous reporting period.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#101629] p-4 text-white border border-white/10 space-y-2.5">
      <div className="rounded-xl bg-[#655BFA]/15 border border-[#655BFA]/35 p-2.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-mono-num text-[#C4BAFF]">DEC-1024</span>
          <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[9px] font-semibold text-rose-200">
            Critical
          </span>
        </div>
        <p className="mt-1 text-xs font-semibold text-white">Review Customer Retention Strategy</p>
      </div>
      <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 border border-white/10 text-[11px]">
        <span className="text-[#D6DDF0] truncate">90-day renewal review cadence</span>
        <span className="shrink-0 font-mono-num text-[#35C6DE] font-semibold ml-2">72%</span>
      </div>
      <div className="flex items-center justify-between text-[10px] text-[#929CB3] px-1">
        <span>Owner: Customer Success</span>
        <span className="text-emerald-400 font-medium">In Progress</span>
      </div>
    </div>
  );
};

export const CapabilitiesSection: React.FC = () => {
  const [highlightedIdx, setHighlightedIdx] = useState(0);

  const handlePrev = () => {
    setHighlightedIdx((prev) => (prev === 0 ? CAPABILITIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setHighlightedIdx((prev) => (prev === CAPABILITIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="capabilities" className="bg-[#F3F5FA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#655BFA]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
                Platform Capabilities
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629] leading-[1.15]">
              Everything You Need to Connect Performance With Decisions.
              <span className="ml-3 inline-block h-[3px] w-12 align-middle rounded-full bg-[#101629]" />
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Highlight previous capability"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#101629] border border-[#101629]/10 shadow-sm hover:border-[#655BFA]/40 hover:text-[#655BFA] transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Highlight next capability"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#101629] text-white shadow-md hover:bg-[#655BFA] transition-all cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {CAPABILITIES.map((cap, index) => {
            const Icon = cap.icon;
            const isHighlighted = index === highlightedIdx;
            return (
              <article
                key={cap.code}
                onMouseEnter={() => setHighlightedIdx(index)}
                className={`rounded-3xl bg-white p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                  isHighlighted
                    ? 'ring-2 ring-[#655BFA] shadow-[0_26px_65px_-20px_rgba(101,91,250,0.28)]'
                    : 'border border-[#101629]/8 shadow-[0_14px_40px_-20px_rgba(16,22,41,0.1)] hover:border-[#655BFA]/30'
                }`}
              >
                <div className="space-y-5">
                  <CapabilityVisual type={cap.visualType} />

                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#655BFA]">
                        <Icon className="h-4 w-4" />
                        {cap.code}
                      </span>
                      {isHighlighted && (
                        <span className="rounded-full bg-[#655BFA]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#655BFA]">
                          Featured Module
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101629]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#525E78] leading-relaxed">{cap.description}</p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#101629]/8">
                    {cap.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs sm:text-[13px] text-[#33405C]">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#655BFA]/12 text-[#655BFA]">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
