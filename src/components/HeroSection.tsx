import React from 'react';
import {
  ArrowRight,
  Play,
  Database,
  Target,
  BarChart3,
  GitBranch,
  CheckSquare,
  ShieldCheck,
} from 'lucide-react';

const PILLARS = [
  { icon: Database, label: 'Business Metrics', sub: 'Structured Datasets' },
  { icon: Target, label: 'KPI Analysis', sub: 'Targets & Variance' },
  { icon: BarChart3, label: 'Analytical Observations', sub: 'Period Comparisons' },
  { icon: GitBranch, label: 'Decisions', sub: 'Evidence-Linked' },
  { icon: CheckSquare, label: 'Actions', sub: 'Accountable Follow-up' },
];

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="relative bg-[#101629] pt-28 pb-20 lg:pt-36 lg:pb-28 min-h-[620px] lg:min-h-[690px] flex items-center overflow-hidden">
        {/* Full-Bleed 3D Decision Intelligence Background Graphic */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/images/nerqiva-hero-3d.jpg"
            alt=""
            className="h-full w-full object-cover object-right opacity-90 lg:opacity-100"
          />
          {/* Smooth left-to-right dark navy fade so left headline/CTAs stay razor-sharp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#101629] via-[#101629]/70 via-42% to-transparent" />
          {/* Top and bottom subtle fades for seamless blending with navbar & section edge */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#101629]/60 via-transparent to-[#101629]" />
        </div>

        {/* Subtle ambient lighting glow */}
        <div className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-[#655BFA]/15 blur-[120px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Headline, Copy & CTAs */}
            <div className="lg:col-span-6 xl:col-span-5 space-y-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#9A86F8]/35 bg-[#171D3A]/80 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#35C6DE] animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D6DDF0]">
                  Decision Intelligence Platform
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-[0_4px_24px_rgba(16,22,41,0.7)]">
                Turn Business Insights Into{' '}
                <span className="bg-gradient-to-r from-[#9A86F8] via-[#3978F6] to-[#35C6DE] bg-clip-text text-transparent">
                  Confident Decisions.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#C7D2E8] leading-relaxed max-w-xl">
                Bring business metrics, KPI performance, analytical observations, and management decisions
                together in one centralized decision intelligence platform.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href="#platform"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#655BFA]/35 hover:shadow-[#655BFA]/55 hover:brightness-110 transition-all"
                >
                  Explore Platform
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#live-demo"
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-white hover:text-[#35C6DE] transition-colors"
                >
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#35C6DE]/65 bg-[#101629]/75 backdrop-blur-md shadow-lg shadow-[#35C6DE]/15 group-hover:border-[#35C6DE] group-hover:scale-105 transition-all">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#35C6DE] to-[#3978F6] text-[#101629]">
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </span>
                  </span>
                  <span>View Live Demo</span>
                </a>
              </div>

              <div className="pt-3 flex items-center gap-3 border-t border-white/15 max-w-md">
                <ShieldCheck className="h-4 w-4 text-[#35C6DE] shrink-0" />
                <p className="text-xs sm:text-sm text-[#B5C0D8]">
                  Connect performance insights with structured business decisions.
                </p>
              </div>
            </div>

            {/* Right Column: Open space letting the full-bleed 3D graphic shine */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7 min-h-[440px]" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="bg-white py-8 border-b border-[#101629]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl lg:rounded-full bg-[#F3F5FA] px-6 py-5 lg:px-10 lg:py-4 border border-[#101629]/5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 items-center">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.label} className="flex items-center gap-3 justify-start lg:justify-center">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#655BFA] shadow-sm border border-[#101629]/6">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xs sm:text-sm font-bold text-[#101629] truncate">
                        {pillar.label}
                      </p>
                      <p className="text-[11px] text-[#64708A] truncate">{pillar.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
