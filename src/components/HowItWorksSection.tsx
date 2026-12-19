import React, { useState } from 'react';
import { Database, SlidersHorizontal, BarChart3, GitBranch, CheckSquare } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    code: 'STEP 01',
    title: 'ORGANIZE',
    stageLabel: 'Business Datasets',
    description: 'Centralize business datasets, performance records, and organizational metrics.',
    detail: 'Structured manual entries and uploaded datasets grouped by department and reporting period.',
    icon: Database,
    color: '#35C6DE',
    angleDeg: -90,
  },
  {
    code: 'STEP 02',
    title: 'DEFINE',
    stageLabel: 'KPI Configuration',
    description: 'Configure KPI definitions, performance targets, and reporting periods.',
    detail: 'Establish consistent formulas, ownership, target thresholds, and status indicators.',
    icon: SlidersHorizontal,
    color: '#3978F6',
    angleDeg: -45,
  },
  {
    code: 'STEP 03',
    title: 'ANALYZE',
    stageLabel: 'Performance Analysis',
    description: 'Review dashboards, compare performance indicators, and document analytical observations.',
    detail: 'Compare reporting periods, inspect variance across departments, and record structured insights.',
    icon: BarChart3,
    color: '#655BFA',
    angleDeg: 0,
  },
  {
    code: 'STEP 04',
    title: 'DECIDE',
    stageLabel: 'Decision Records',
    description: 'Record management decisions and connect them with relevant performance findings.',
    detail: 'Link every leadership decision directly to its supporting KPIs and analytical observations.',
    icon: GitBranch,
    color: '#9A86F8',
    angleDeg: 45,
  },
  {
    code: 'STEP 05',
    title: 'ACT',
    stageLabel: 'Follow-up Actions',
    description: 'Assign follow-up activities, monitor progress, and maintain decision histories.',
    detail: 'Track responsible owners, deadlines, completion progress, and historical institutional context.',
    icon: CheckSquare,
    color: '#171D3A',
    angleDeg: 90,
  },
];

// Tight, generously proportioned SVG geometry so the radial diagram fills its column boldly
const VB_W = 472;
const VB_H = 544;
const CX = 176;
const CY = 272;
const HUB_R = 104;
const ORBIT_R = 140;
const OUTER_R = 220;

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="bg-[#F3F5FA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#655BFA]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
              How It Works
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629] leading-[1.15]">
            From Business Metrics to Documented Decisions.
            <span className="ml-3 inline-block h-[3px] w-12 align-middle rounded-full bg-[#101629]" />
          </h2>
          <p className="text-base text-[#525E78]">
            A clear, five-stage decision intelligence workflow connecting operational evidence to accountable follow-through.
          </p>
        </div>

        {/* Two-Column Infographic Card (Larger Radial Hub Left + Neat Aligned Timeline Right) */}
        <div className="rounded-3xl bg-white border border-[#101629]/8 shadow-[0_24px_65px_-24px_rgba(16,22,41,0.12)] p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* LEFT COLUMN: Larger, Tight-Cropped Radial Hub-and-Arc Diagram */}
            <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[540px] aspect-[472/544]">
                <svg
                  viewBox={`0 0 ${VB_W} ${VB_H}`}
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="hub-shadow" x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#101629" floodOpacity="0.13" />
                    </filter>
                    <filter id="node-shadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#101629" floodOpacity="0.12" />
                    </filter>
                  </defs>

                  {/* Segmented Orbital Ring */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={ORBIT_R}
                    stroke="#929CB3"
                    strokeWidth="3.2"
                    strokeDasharray="54 16"
                    opacity="0.72"
                  />

                  {/* Central Elevated White Hub Circle */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={HUB_R}
                    fill="#FFFFFF"
                    stroke="#E6EAF4"
                    strokeWidth="2"
                    filter="url(#hub-shadow)"
                  />

                  {/* 5 Orbital Pin Markers with Outward Pointers + Outer Colored Rings */}
                  {WORKFLOW_STEPS.map((step, idx) => {
                    const rad = (step.angleDeg * Math.PI) / 180;
                    const pinX = CX + ORBIT_R * Math.cos(rad);
                    const pinY = CY + ORBIT_R * Math.sin(rad);
                    const outX = CX + OUTER_R * Math.cos(rad);
                    const outY = CY + OUTER_R * Math.sin(rad);
                    const isActive = idx === activeStep;

                    return (
                      <g key={step.code}>
                        {/* Orbital Pin with Outward Pointer */}
                        <g transform={`translate(${pinX}, ${pinY}) rotate(${step.angleDeg})`}>
                          <polygon
                            points="13,-7.5 26,0 13,7.5"
                            fill={isActive ? step.color : '#8C96AE'}
                            className="transition-colors duration-200"
                          />
                          <circle
                            cx="0"
                            cy="0"
                            r="14"
                            fill="#FFFFFF"
                            stroke={isActive ? step.color : '#8C96AE'}
                            strokeWidth="2.6"
                          />
                          <circle cx="0" cy="0" r="6" fill={step.color} />
                        </g>

                        {/* Outer Colored Ring Medallion */}
                        <circle
                          cx={outX}
                          cy={outY}
                          r={isActive ? 48 : 44}
                          fill={step.color}
                          filter="url(#node-shadow)"
                          className="transition-all duration-200"
                        />
                        <circle
                          cx={outX}
                          cy={outY}
                          r={isActive ? 36 : 33}
                          fill="#FFFFFF"
                          className="transition-all duration-200"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Central Hub Crisp Typography Overlay */}
                <div
                  style={{
                    left: `${(CX / VB_W) * 100}%`,
                    top: `${(CY / VB_H) * 100}%`,
                  }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[38%] text-center px-2"
                >
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#64708A]">
                    Nerqiva
                  </p>
                  <p className="font-display text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-[#101629] leading-tight mt-0.5">
                    DECISION WORKFLOW
                  </p>
                  <p
                    className="mt-1.5 font-mono-num text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: WORKFLOW_STEPS[activeStep].color }}
                  >
                    {WORKFLOW_STEPS[activeStep].code} &bull; {WORKFLOW_STEPS[activeStep].title}
                  </p>
                </div>

                {/* Interactive Clickable Icon Medallions */}
                {WORKFLOW_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const rad = (step.angleDeg * Math.PI) / 180;
                  const outX = CX + OUTER_R * Math.cos(rad);
                  const outY = CY + OUTER_R * Math.sin(rad);
                  const isActive = idx === activeStep;

                  return (
                    <button
                      key={step.code}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      aria-label={`${step.code} ${step.title}: ${step.stageLabel}`}
                      style={{
                        left: `${(outX / VB_W) * 100}%`,
                        top: `${(outY / VB_H) * 100}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full cursor-pointer focus:outline-none"
                    >
                      <Icon
                        className={`h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-200 ${
                          isActive ? 'scale-110' : 'scale-100'
                        }`}
                        style={{ color: isActive ? step.color : '#33405C' }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Perfectly Aligned Vertical Dashed-Line 5-Step List */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="relative space-y-3.5">
                {/* Continuous Vertical Dashed Line centered at x = 14px (dead-center of 28px circle markers) */}
                <div
                  className="pointer-events-none absolute left-[13px] top-6 bottom-6 border-l-2 border-dashed border-[#929CB3]/55"
                  aria-hidden="true"
                />

                {WORKFLOW_STEPS.map((step, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <div key={step.code} className="relative flex items-start gap-4 sm:gap-5">
                      {/* Circular Marker Dead-Center on the Dashed Line */}
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        onMouseEnter={() => setActiveStep(idx)}
                        aria-label={`Select ${step.code}`}
                        className="relative z-10 mt-3.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border-2 transition-transform duration-200 cursor-pointer"
                        style={{
                          borderColor: isActive ? step.color : '#929CB3',
                          transform: isActive ? 'scale(1.12)' : 'scale(1)',
                        }}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: step.color }}
                        />
                      </button>

                      {/* Step Content Card */}
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        onMouseEnter={() => setActiveStep(idx)}
                        className={`flex-1 text-left rounded-2xl px-4 py-3.5 transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-[#F3F5FA] border-[#101629]/8 shadow-sm'
                            : 'bg-transparent border-transparent hover:bg-[#F3F5FA]/60'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className="font-display text-sm sm:text-[15px] font-extrabold uppercase tracking-wide"
                            style={{ color: step.color }}
                          >
                            {step.code} &ndash; {step.title}
                          </h3>
                          <span className="rounded-full bg-white border border-[#101629]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#525E78]">
                            {step.stageLabel}
                          </span>
                        </div>

                        <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#2A3550] leading-relaxed">
                          {step.description}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#7A86A1] leading-snug">
                          {step.detail}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Pipeline Summary Pill */}
        <div className="mt-8 rounded-2xl bg-white border border-[#101629]/8 px-6 py-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-[#101629]">
          <span>Business Datasets</span>
          <span className="text-[#655BFA]">→</span>
          <span>KPI Configuration</span>
          <span className="text-[#655BFA]">→</span>
          <span>Performance Analysis</span>
          <span className="text-[#655BFA]">→</span>
          <span>Decision Records</span>
          <span className="text-[#655BFA]">→</span>
          <span className="text-[#3978F6]">Follow-up Actions</span>
        </div>
      </div>
    </section>
  );
};
