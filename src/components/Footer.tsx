import React, { useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { NerqivaLogo } from './Navbar';

export const Footer: React.FC = () => {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#101629] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <NerqivaLogo dark />
            <p className="text-sm text-[#929CB3] leading-relaxed max-w-sm">
              Nerqiva is a centralized Decision Intelligence and Business Analytics platform built to organize
              business metrics, monitor KPIs, document analytical observations, and connect performance insights
              with structured management decisions.
            </p>
            <p className="text-xs font-mono-num text-[#6F7C9B]">nerqiva.net</p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-[#929CB3]">
                <li><a href="#platform" className="hover:text-white transition-colors">About Nerqiva</a></li>
                <li><a href="#capabilities" className="hover:text-white transition-colors">Platform</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm text-[#929CB3]">
                <li><a href="#capabilities" className="hover:text-white transition-colors">Business Metrics</a></li>
                <li><a href="#kpi-management" className="hover:text-white transition-colors">KPI Management</a></li>
                <li><a href="#live-demo" className="hover:text-white transition-colors">Analytics</a></li>
                <li><a href="#decision-management" className="hover:text-white transition-colors">Decision Management</a></li>
                <li><a href="#reporting" className="hover:text-white transition-colors">Reporting</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">
                Solutions
              </h3>
              <ul className="space-y-2.5 text-sm text-[#929CB3]">
                <li><a href="#solutions" className="hover:text-white transition-colors">Executive Teams</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">Business Analysts</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">Department Heads</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">Operations Managers</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-sm text-[#929CB3]">
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#live-demo" className="hover:text-white transition-colors">Live Demo</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-[#929CB3]">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('privacy')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#929CB3]">
            &copy; {new Date().getFullYear()} Nerqiva (nerqiva.net). All rights reserved. Sample figures shown in product demonstrations are illustrative only.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#D6DDF0] hover:border-[#655BFA]/60 hover:bg-[#655BFA]/15 hover:text-white transition-all cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Legal Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090D1A]/75 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl rounded-3xl border border-white/15 bg-[#141B34] p-7 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              className="absolute top-5 right-5 rounded-full p-2 text-[#929CB3] hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close legal notice"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-display text-xl font-bold">
              {legalDoc === 'privacy' ? 'Privacy Policy Overview' : 'Terms & Conditions Overview'}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#C7D0E6] leading-relaxed">
              {legalDoc === 'privacy' ? (
                <>
                  <p>
                    Nerqiva respects organizational privacy and data governance. Information submitted through the
                    demo request or inquiry form on nerqiva.net is used solely to respond to your consultation
                    request.
                  </p>
                  <p>
                    All metrics, KPIs, datasets, observations, decisions, and action plans displayed in the public
                    interactive demonstration are illustrative sample records and do not represent live customer data.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    This website presents the product architecture and planned capabilities of the Nerqiva Decision
                    Intelligence &amp; Business Analytics platform.
                  </p>
                  <p>
                    Subscription plan structures and pricing placeholders are provided for informational scoping
                    only. Final commercial terms, onboarding scope, and service agreements are established in writing
                    prior to subscription activation.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded-full bg-[#655BFA] px-5 py-2 text-xs font-semibold text-white hover:brightness-110 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
