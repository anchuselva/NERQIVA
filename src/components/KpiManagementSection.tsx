import React, { useState } from 'react';
import { ArrowRight, Target, TrendingUp, CheckCircle2 } from 'lucide-react';
import { SAMPLE_KPIS } from '../data/sampleData';

const KPI_GROUPS = ['All', 'Financial', 'Customer', 'Commercial', 'Operational'] as const;

export const KpiManagementSection: React.FC = () => {
  const [group, setGroup] = useState<(typeof KPI_GROUPS)[number]>('All');
  const [comparePrior, setComparePrior] = useState(true);

  const visibleKpis =
    group === 'All' ? SAMPLE_KPIS.slice(0, 5) : SAMPLE_KPIS.filter((k) => k.category === group);

  return (
    <section id="kpi-management" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#655BFA]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
                KPI &amp; Metrics Management
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629] leading-[1.15]">
              Measure What Matters. Monitor What Moves Your Business.
              <span className="ml-3 inline-block h-[3px] w-10 align-middle rounded-full bg-[#101629]" />
            </h2>

            <p className="text-base text-[#525E78] leading-relaxed">
              Eliminate conflicting spreadsheet formulas. Define standardized KPI specifications, establish clear
              performance targets per department, and monitor actual results across reporting periods in one
              structured view.
            </p>

            <ul className="space-y-3 text-sm text-[#33405C]">
              {[
                'Standardized KPI definitions, categories, and ownership',
                'Target vs. actual tracking with variance status indicators',
                'Department-level KPI grouping and period-over-period comparisons',
                'Historical performance records ready for management review',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#655BFA] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#live-demo"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#655BFA]/25 hover:brightness-110 transition-all"
              >
                Explore KPI Management
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#101629]/10 bg-[#F3F5FA] p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(16,22,41,0.16)] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {KPI_GROUPS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGroup(g)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        group === g
                          ? 'bg-[#101629] text-white shadow-sm'
                          : 'bg-white text-[#525E78] border border-[#101629]/8 hover:text-[#101629]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#525E78] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={comparePrior}
                    onChange={(e) => setComparePrior(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#655BFA]"
                  />
                  Compare prior period
                </label>
              </div>

              <div className="space-y-3">
                {visibleKpis.map((kpi) => {
                  const statusTone =
                    kpi.status === 'Exceeded' || kpi.status === 'On Track'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : kpi.status === 'Watch'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200';
                  return (
                    <div
                      key={kpi.id}
                      className="rounded-2xl bg-white p-4 border border-[#101629]/6 shadow-sm hover:border-[#655BFA]/35 transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#655BFA]/10 text-[#655BFA]">
                            <Target className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="font-display text-sm font-bold text-[#101629]">{kpi.name}</p>
                            <p className="text-[11px] text-[#64708A]">
                              {kpi.department} &bull; {kpi.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {comparePrior && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F5FA] px-2.5 py-0.5 text-[11px] font-mono-num font-medium text-[#33405C]">
                              <TrendingUp className="h-3 w-3 text-[#655BFA]" />
                              {kpi.periodDelta}
                            </span>
                          )}
                          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusTone}`}>
                            {kpi.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-12 items-center gap-3">
                        <div className="col-span-4 sm:col-span-3">
                          <span className="font-mono-num text-base font-bold text-[#101629]">{kpi.currentValue}</span>
                          <span className="block text-[10px] text-[#64708A]">Target {kpi.targetValue}</span>
                        </div>
                        <div className="col-span-8 sm:col-span-6">
                          <div className="h-2 w-full rounded-full bg-[#F3F5FA] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#655BFA] via-[#3978F6] to-[#35C6DE]"
                              style={{ width: `${Math.min(kpi.performancePct, 100)}%` }}
                            />
                          </div>
                        </div>
                        <div className="hidden sm:flex col-span-3 items-end justify-end gap-1 h-7">
                          {kpi.trend.map((pt, idx) => {
                            const maxT = Math.max(...kpi.trend);
                            const h = Math.max(25, Math.round((pt / maxT) * 100));
                            return (
                              <span
                                key={idx}
                                className="w-2 rounded-t-sm bg-[#655BFA]/70"
                                style={{ height: `${h}%` }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#64708A] text-right">
                Illustrative sample KPI values &bull; Reporting period: Q4 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
