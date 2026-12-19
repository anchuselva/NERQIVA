import React, { useState } from 'react';
import { Check, Sparkles, Info } from 'lucide-react';

interface Plan {
  name: string;
  subtitle: string;
  monthlyPlaceholder: string;
  yearlyPlaceholder: string;
  cta: string;
  recommended?: boolean;
  features: string[];
}

const PLANS: Plan[] = [
  {
    name: 'STARTER',
    subtitle: 'For small teams organizing business metrics.',
    monthlyPlaceholder: '[Monthly Rate TBD]',
    yearlyPlaceholder: '[Annual Rate TBD]',
    cta: 'Get Started',
    features: [
      'Basic dataset management',
      'Standard KPI configuration',
      'Basic dashboards',
      'Limited analytical records',
      'Basic decision documentation',
      'Limited reporting',
      'Limited user accounts',
      'Standard support',
    ],
  },
  {
    name: 'PROFESSIONAL',
    subtitle: 'For growing organizations managing multiple departments.',
    monthlyPlaceholder: '[Monthly Rate TBD]',
    yearlyPlaceholder: '[Annual Rate TBD]',
    cta: 'Choose Professional',
    recommended: true,
    features: [
      'Expanded dataset capacity',
      'Advanced KPI management',
      'Customizable dashboards',
      'Department-level analytics',
      'Expanded reporting',
      'Analytical observation management',
      'Decision history',
      'Follow-up action tracking',
      'Multiple user accounts',
      'Priority support',
    ],
  },
  {
    name: 'ENTERPRISE',
    subtitle: 'For larger organizations requiring organizational reporting and governance.',
    monthlyPlaceholder: '[Custom Scope]',
    yearlyPlaceholder: '[Custom Annual Scope]',
    cta: 'Contact Sales',
    features: [
      'Expanded dataset capacity',
      'Multiple department workspaces',
      'Advanced KPI configuration',
      'Custom dashboards',
      'Expanded analytics and reporting',
      'Organizational access controls',
      'Decision governance workflows',
      'Expanded user management',
      'Custom onboarding',
      'Enterprise support',
    ],
  },
];

export const PricingSection: React.FC = () => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <section id="pricing" className="bg-[#F3F5FA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Billing Toggle */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#655BFA]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
              Subscription Plans
            </span>
            <span className="h-[2px] w-6 bg-[#655BFA]" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629]">
            Flexible Intelligence for Every Organization.
          </h2>

          <p className="text-sm sm:text-base text-[#525E78]">
            Choose a tier aligned with your organizational structure, department workspaces, and governance requirements.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="pt-3 flex items-center justify-center gap-3">
            <div className="inline-flex rounded-full bg-white p-1.5 border border-[#101629]/10 shadow-sm">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-[#101629] text-white shadow'
                    : 'text-[#525E78] hover:text-[#101629]'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  billing === 'yearly'
                    ? 'bg-gradient-to-r from-[#655BFA] to-[#3978F6] text-white shadow'
                    : 'text-[#525E78] hover:text-[#101629]'
                }`}
              >
                Yearly Billing
              </button>
            </div>
          </div>

          <p className="inline-flex items-center gap-1.5 text-xs text-[#64708A]">
            <Info className="h-3.5 w-3.5 text-[#655BFA]" />
            Pricing fields below are editable placeholders and do not represent finalized commercial pricing.
          </p>
        </div>

        {/* 3 Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                plan.recommended
                  ? 'bg-[#101629] text-white shadow-[0_32px_80px_-20px_rgba(16,22,41,0.55)] ring-2 ring-[#655BFA] lg:-translate-y-2'
                  : 'bg-white text-[#101629] border border-[#101629]/10 shadow-sm hover:border-[#655BFA]/40'
              }`}
            >
              <div>
                {plan.recommended && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white mb-4">
                    <Sparkles className="h-3 w-3" /> Recommended Plan
                  </span>
                )}

                <h3 className="font-display text-sm font-extrabold tracking-[0.14em] uppercase text-[#655BFA]">
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    plan.recommended ? 'text-[#B5C0D8]' : 'text-[#525E78]'
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div
                  className={`mt-6 pb-6 border-b ${
                    plan.recommended ? 'border-white/10' : 'border-[#101629]/8'
                  }`}
                >
                  <p className="font-display font-mono-num text-2xl sm:text-3xl font-extrabold">
                    {billing === 'monthly' ? plan.monthlyPlaceholder : plan.yearlyPlaceholder}
                  </p>
                  <p className={`mt-1 text-xs ${plan.recommended ? 'text-[#929CB3]' : 'text-[#64708A]'}`}>
                    {billing === 'monthly' ? 'Billed monthly (placeholder)' : 'Billed annually (placeholder)'}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          plan.recommended
                            ? 'bg-[#35C6DE]/20 text-[#35C6DE]'
                            : 'bg-[#655BFA]/12 text-[#655BFA]'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span className={plan.recommended ? 'text-[#D6DDF0]' : 'text-[#33405C]'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`mt-8 block w-full text-center rounded-full py-3.5 text-sm font-semibold transition-all ${
                  plan.recommended
                    ? 'bg-gradient-to-r from-[#655BFA] to-[#3978F6] text-white shadow-lg shadow-[#655BFA]/35 hover:brightness-110'
                    : 'bg-[#101629] text-white hover:bg-[#655BFA]'
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
