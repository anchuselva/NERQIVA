import React from 'react';
import { Briefcase, LineChart, Users, Settings2, ArrowUpRight, Check } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: Briefcase,
    title: 'Executive & Strategy Teams',
    description:
      'Review organizational performance, monitor strategic KPIs, and maintain structured management decision records.',
    highlights: [
      'Organization-wide executive KPI scorecards',
      'Traceable decision logs linked to evidence',
      'Cross-department period summaries',
    ],
    href: '#live-demo',
  },
  {
    icon: LineChart,
    title: 'Business Analysts & BI Professionals',
    description:
      'Organize business datasets, configure metrics, document observations, and prepare performance reports.',
    highlights: [
      'Structured dataset & metric cataloging',
      'Consistent KPI definitions & target tracking',
      'Exportable analytical performance reports',
    ],
    href: '#capabilities',
  },
  {
    icon: Users,
    title: 'Department Heads',
    description:
      'Monitor departmental KPIs, compare performance periods, and coordinate follow-up activities.',
    highlights: [
      'Department-level KPI dashboards & variance views',
      'Quarterly performance period comparisons',
      'Action ownership and deadline visibility',
    ],
    href: '#kpi-management',
  },
  {
    icon: Settings2,
    title: 'Operations Managers',
    description:
      'Review operational indicators, identify performance variations, and document improvement actions.',
    highlights: [
      'Operational efficiency & SLA indicator logs',
      'Structured variation observations',
      'Follow-up action progress monitoring',
    ],
    href: '#decision-management',
  },
];

export const SolutionsSection: React.FC = () => {
  return (
    <section id="solutions" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#655BFA]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
                Business Applications
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629] leading-[1.15]">
              Decision Intelligence Across Your Organization.
              <span className="ml-3 inline-block h-[3px] w-12 align-middle rounded-full bg-[#101629]" />
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#525E78] max-w-md">
            Built for teams that rely on consistent metrics, transparent analysis, and disciplined decision follow-up.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            return (
              <article
                key={sol.title}
                className="group rounded-3xl border border-[#101629]/10 bg-white p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#655BFA]/45 hover:shadow-[0_24px_60px_-20px_rgba(101,91,250,0.2)] hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F5FA] text-[#655BFA] group-hover:bg-gradient-to-br group-hover:from-[#655BFA] group-hover:to-[#3978F6] group-hover:text-white transition-all">
                    <Icon className="h-5 w-5" />
                  </span>

                  <h3 className="font-display text-lg font-bold text-[#101629] leading-snug">{sol.title}</h3>
                  <p className="text-sm text-[#525E78] leading-relaxed">{sol.description}</p>

                  <ul className="space-y-2 pt-2 border-t border-[#101629]/8">
                    {sol.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-[#33405C]">
                        <Check className="h-3.5 w-3.5 text-[#3978F6] mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={sol.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#101629] group-hover:text-[#655BFA] transition-colors"
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
