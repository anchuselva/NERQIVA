import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  impact: string;
  bgColor: string;
  image: string;
  staggered: boolean;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    name: 'Anna Dean',
    role: 'VP of Analytics',
    company: 'Veridian Commerce',
    quote:
      'Nerqiva gave our leadership team a single, disciplined place to define KPIs and review quarterly performance without reconciling five competing spreadsheets before every board meeting.',
    impact: 'Unified 42 executive KPIs',
    bgColor: '#C5BCFF',
    image: '/images/testimonials/testimonial-1.jpg?v=2',
    staggered: false,
  },
  {
    id: 'testimonial-2',
    name: 'Chris Mezy',
    role: 'Head of Data Engineering',
    company: 'Northstar Logistics',
    quote:
      'Connecting structured datasets directly to period-over-period comparisons transformed our monthly reviews. Every analytical observation is documented alongside the exact numbers behind it.',
    impact: '3.2x faster review prep',
    bgColor: '#9BE6F3',
    image: '/images/testimonials/testimonial-2.jpg?v=2',
    staggered: true,
  },
  {
    id: 'testimonial-3',
    name: 'Leslie Schnider',
    role: 'Director of Operations',
    company: 'Kestrel Industrial',
    quote:
      'What sets Nerqiva apart is decision traceability. Six months later, anyone on our operations council can inspect why a capacity decision was made and track every follow-up action.',
    impact: '94% action follow-through',
    bgColor: '#DCE4F6',
    image: '/images/testimonials/testimonial-3.jpg?v=2',
    staggered: false,
  },
  {
    id: 'testimonial-4',
    name: 'Jim Brickton',
    role: 'Chief Strategy Officer',
    company: 'Helios Financial Group',
    quote:
      'Instead of static slide decks that go stale the day after a meeting, Nerqiva keeps our departmental scorecards, observations, and executive decisions linked in one living record.',
    impact: '6 departments aligned',
    bgColor: '#A9CAFF',
    image: '/images/testimonials/testimonial-4.jpg?v=2',
    staggered: true,
  },
];

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="nq-dark-section relative overflow-hidden py-24 lg:py-32 text-white"
    >
      {/* Subtle architectural grid matching other Nerqiva dark sections */}
      <div
        aria-hidden="true"
        className="nq-grid-pattern pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#35C6DE]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#35C6DE]">
                Customer Perspectives
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]">
              Supporting Clearer Business Thinking.
              <span className="ml-3 inline-block h-[3px] w-12 align-middle rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE]" />
            </h2>
            <p className="text-sm sm:text-base text-[#929CB3]">
              Select a leader below to read how their team structures KPIs, observations, and management decisions in Nerqiva.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#171D3A]/80 text-white hover:bg-[#171D3A] hover:border-[#9A86F8]/60 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] text-white shadow-lg shadow-[#655BFA]/30 hover:brightness-110 transition-all cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Staggered Vertical Pill Cards */}
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 lg:gap-7 items-start">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`group relative mx-auto flex flex-col items-center justify-start w-full max-w-[250px] sm:max-w-none h-[420px] sm:h-[440px] lg:h-[465px] rounded-[999px] overflow-hidden text-center transition-all duration-500 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35C6DE] ${
                  item.staggered ? 'sm:mt-14 lg:mt-20' : ''
                } ${
                  isActive
                    ? '-translate-y-2 ring-2 ring-[#9A86F8] ring-offset-4 ring-offset-[#101629] shadow-[0_28px_65px_-20px_rgba(101,91,250,0.45)]'
                    : 'opacity-90 hover:opacity-100 hover:-translate-y-1.5'
                }`}
                style={{ backgroundColor: item.bgColor }}
              >
                {/* Full-bleed monochrome portrait on matching Nerqiva pastel tint */}
                <img
                  src={item.image}
                  alt={`${item.name}, ${item.role}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Top Typography */}
                <div className="relative z-10 w-full px-6 pt-12 sm:pt-14">
                  <h3 className="font-display text-[15px] sm:text-base font-extrabold uppercase tracking-[0.06em] text-[#101629] leading-tight">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#101629]/80">
                    {item.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Testimonial Quote Spotlight */}
        <div className="mx-auto mt-14 lg:mt-16 max-w-4xl">
          <div className="glass-dark relative rounded-3xl p-7 sm:p-9 lg:p-10 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#101629] transition-colors duration-300"
                style={{ backgroundColor: active.bgColor }}
              >
                <Quote className="h-5 w-5" />
              </div>

              <div className="flex-1 space-y-5">
                <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#D6DDF0] font-normal">
                  &ldquo;{active.quote}&rdquo;
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-colors duration-300"
                      style={{ backgroundColor: active.bgColor }}
                    />
                    <span className="font-display text-sm font-bold uppercase tracking-wider text-white">
                      {active.name}
                    </span>
                    <span className="text-white/30">&bull;</span>
                    <span className="text-xs sm:text-sm text-[#929CB3]">
                      {active.role}, {active.company}
                    </span>
                  </div>

                  <span
                    className="inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold text-[#101629] transition-colors duration-300"
                    style={{ backgroundColor: active.bgColor }}
                  >
                    {active.impact}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pill Indicator Dots */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-8' : 'w-2 opacity-40 hover:opacity-75'
                  }`}
                  style={{ backgroundColor: item.bgColor }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
