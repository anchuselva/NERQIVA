import React from 'react';
import {
  Database,
  LineChart,
  GitBranch,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight,
  Layers,
} from 'lucide-react';

const VALUE_CARDS = [
  {
    number: '01',
    icon: Database,
    title: 'Centralized Business Metrics',
    description:
      'Maintain business indicators, KPI definitions, datasets, and performance records in one organized workspace.',
    accent: '#35C6DE',
    arcPosition: 'bottom' as const,
    leftPct: '20.833%',
  },
  {
    number: '02',
    icon: LineChart,
    title: 'Structured Business Analysis',
    description:
      'Document observations, compare reporting periods, and review performance variations through analytical dashboards.',
    accent: '#3978F6',
    arcPosition: 'top' as const,
    leftPct: '50%',
  },
  {
    number: '03',
    icon: GitBranch,
    title: 'Connected Decision Management',
    description:
      'Link analytical findings with management decisions, documented actions, and decision histories.',
    accent: '#655BFA',
    arcPosition: 'bottom' as const,
    leftPct: '79.167%',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="platform" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#655BFA]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
                About Nerqiva
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629] leading-[1.16]">
              Bringing Business Performance and Decisions Together.
              <span className="ml-3 inline-block h-[3px] w-12 align-middle rounded-full bg-[#101629]" />
            </h2>

            <p className="text-base text-[#525E78] leading-relaxed">
              Organizations need more than disconnected reports to understand business performance. Nerqiva
              provides a centralized environment for maintaining business metrics, monitoring KPIs, documenting
              analytical observations, and organizing management decisions.
            </p>

            <div className="rounded-2xl bg-[#F3F5FA] p-5 border border-[#101629]/6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#101629]">
                Replacing Fragmented Spreadsheets With Structured Governance
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#424E68]">
                {[
                  'Consistent organization-wide KPI definitions',
                  'Clear period-over-period comparisons',
                  'Centralized analytical observation logs',
                  'Traceable management decisions & follow-ups',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#655BFA] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <a
                href="#live-demo"
                className="inline-flex items-center gap-2 rounded-full bg-[#101629] px-6 py-3 text-sm font-semibold text-white hover:bg-[#171D3A] transition-colors shadow-lg shadow-[#101629]/15"
              >
                Inspect Live Workspace
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-[#101629] p-6 sm:p-7 text-white shadow-[0_28px_70px_-20px_rgba(16,22,41,0.4)] border border-[#655BFA]/20 overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#655BFA]/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#35C6DE]/15 blur-3xl" />

              <div className="relative space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#655BFA]/25 text-[#9A86F8]">
                      <Layers className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-white">Unified Decision Workspace</p>
                      <p className="text-[11px] text-[#929CB3]">Illustrative record traceability view</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#35C6DE]/15 border border-[#35C6DE]/30 px-2.5 py-1 text-[10px] font-semibold text-[#35C6DE]">
                    Q4 2026
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3978F6]/20 text-[#3978F6]">
                        <FileSpreadsheet className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-[#929CB3]">Dataset &amp; KPI</p>
                        <p className="text-sm font-semibold text-white truncate">
                          Customer Metrics → Retention 88.5% (Target 92%)
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      Watch
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#35C6DE]">
                        OBS-302 • Analytical Observation
                      </span>
                      <span className="text-[10px] text-[#929CB3]">Customer Success</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D6DDF0] leading-relaxed">
                      Mid-tier renewal cohort shows gradual retention softness over three reporting periods.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-[#655BFA]/25 to-[#3978F6]/20 border border-[#655BFA]/40 p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono-num font-semibold text-[#C4BAFF]">
                        DEC-1024 • MANAGEMENT DECISION
                      </span>
                      <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        In Progress • 68%
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-white">
                      Review Customer Retention Strategy
                    </p>
                    <p className="mt-1 text-xs text-[#C7D0E6]">
                      Follow-up Action: Launch 90-day pre-renewal executive reviews across mid-tier cohorts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 lg:mt-28">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#101629]">
              Three Pillars of Structured Decision Intelligence
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#525E78]">
              Designed to keep organizational indicators, analysis, and executive follow-through aligned.
            </p>
          </div>

          {/* Desktop & Tablet: Exact Interlocking Alternating-Arc Wave Diagram */}
          <div className="hidden md:block relative mx-auto max-w-5xl aspect-[960/380]">
            <svg
              viewBox="0 0 960 380"
              className="absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              {/* Soft white fills behind circles */}
              <circle cx="200" cy="190" r="140" fill="#FFFFFF" />
              <circle cx="480" cy="190" r="140" fill="#FFFFFF" />
              <circle cx="760" cy="190" r="140" fill="#FFFFFF" />

              {/* Alternating Thick Wave Ribbon (Bottom Cyan -> Top Royal Blue -> Bottom Electric Indigo) */}
              <path
                d="M 60 190 A 140 140 0 0 0 340 190"
                stroke="#35C6DE"
                strokeWidth="24"
                strokeLinecap="round"
                opacity="0.78"
              />
              <path
                d="M 340 190 A 140 140 0 0 1 620 190"
                stroke="#3978F6"
                strokeWidth="24"
                strokeLinecap="round"
                opacity="0.78"
              />
              <path
                d="M 620 190 A 140 140 0 0 0 900 190"
                stroke="#655BFA"
                strokeWidth="24"
                strokeLinecap="round"
                opacity="0.82"
              />

              {/* Crisp Dark Circle Outlines overlapping the wave ribbon */}
              <circle cx="200" cy="190" r="140" stroke="#101629" strokeWidth="1.75" />
              <circle cx="480" cy="190" r="140" stroke="#101629" strokeWidth="1.75" />
              <circle cx="760" cy="190" r="140" stroke="#101629" strokeWidth="1.75" />

              {/* Midline Connector Dots at Start, Intersections, and End */}
              <circle cx="60" cy="190" r="5" fill="#101629" />
              <circle cx="340" cy="190" r="5" fill="#101629" />
              <circle cx="620" cy="190" r="5" fill="#101629" />
              <circle cx="900" cy="190" r="5" fill="#101629" />

              {/* Alternating Step Numbers: 01 Above, 02 Below, 03 Above */}
              <text
                x="200"
                y="32"
                textAnchor="middle"
                fill="#929CB3"
                fontSize="26"
                fontWeight="700"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                01
              </text>
              <text
                x="480"
                y="366"
                textAnchor="middle"
                fill="#929CB3"
                fontSize="26"
                fontWeight="700"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                02
              </text>
              <text
                x="760"
                y="32"
                textAnchor="middle"
                fill="#929CB3"
                fontSize="26"
                fontWeight="700"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                03
              </text>
            </svg>

            {/* Crisp Selectable HTML Content Centered Inside Each Circle */}
            {VALUE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.number}
                  style={{ left: card.leftPct }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[24%] text-center flex flex-col items-center px-2"
                >
                  <Icon
                    className="h-9 w-9 lg:h-11 lg:w-11 mb-3 stroke-[1.5]"
                    style={{ color: card.accent }}
                    aria-hidden="true"
                  />
                  <h4 className="font-display text-sm lg:text-base font-bold text-[#101629] leading-snug">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-[11px] lg:text-xs text-[#64708A] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile Stacked Circular Cards */}
          <div className="md:hidden space-y-6">
            {VALUE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.number}
                  className="relative mx-auto max-w-xs rounded-3xl bg-white p-6 text-center border border-[#101629]/15 shadow-sm"
                  style={{
                    borderBottomWidth: card.arcPosition === 'bottom' ? '8px' : '1px',
                    borderTopWidth: card.arcPosition === 'top' ? '8px' : '1px',
                    borderBottomColor: card.arcPosition === 'bottom' ? card.accent : undefined,
                    borderTopColor: card.arcPosition === 'top' ? card.accent : undefined,
                  }}
                >
                  <span className="font-display font-mono-num text-sm font-bold text-[#929CB3]">
                    {card.number}
                  </span>
                  <div className="mt-2 flex justify-center">
                    <Icon className="h-9 w-9 stroke-[1.6]" style={{ color: card.accent }} />
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-[#101629]">{card.title}</h4>
                  <p className="mt-1.5 text-xs text-[#64708A] leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
