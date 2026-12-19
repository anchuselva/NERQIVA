import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/sampleData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#655BFA]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
              Platform Questions
            </span>
            <span className="h-[2px] w-6 bg-[#655BFA]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629]">
            Frequently Asked Questions.
          </h2>
          <p className="text-sm sm:text-base text-[#525E78] max-w-2xl mx-auto">
            Clear answers about Nerqiva&apos;s decision intelligence workflow, dataset scope, KPI tracking, and subscription tiers.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'border-[#655BFA]/45 bg-[#F3F5FA]/70 shadow-sm'
                    : 'border-[#101629]/10 bg-white hover:border-[#655BFA]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#101629]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#655BFA] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-[#4B5773] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
