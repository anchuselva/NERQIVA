import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenSignIn: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Platform', href: '#platform' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

export const NerqivaLogo: React.FC<{ dark?: boolean }> = ({ dark = true }) => (
  <a href="#home" className="inline-flex items-center gap-2.5 group focus:outline-none">
    <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#655BFA] via-[#3978F6] to-[#35C6DE] p-[1.5px] shadow-lg shadow-[#655BFA]/25">
      <span className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-[#101629]">
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M6 21V7L16 19V7"
            stroke="url(#nav-nq-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="21.5" cy="9" r="2.2" fill="#35C6DE" />
          <circle cx="21.5" cy="19" r="1.9" stroke="#9A86F8" strokeWidth="1.6" />
          <path d="M21.5 11.4V17" stroke="#655BFA" strokeWidth="1.6" strokeLinecap="round" />
          <defs>
            <linearGradient id="nav-nq-grad" x1="6" y1="7" x2="22" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9A86F8" />
              <stop offset="0.5" stopColor="#3978F6" />
              <stop offset="1" stopColor="#35C6DE" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </span>
    <span
      className={`font-display text-lg font-extrabold tracking-[0.14em] transition-colors ${
        dark ? 'text-white' : 'text-[#101629]'
      }`}
    >
      NERQIVA
    </span>
  </a>
);

export const Navbar: React.FC<NavbarProps> = ({ onOpenSignIn }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101629]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_35px_-12px_rgba(6,10,24,0.7)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NerqivaLogo dark />

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#929CB3] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE] transition-all duration-300 ${
                    isActive ? 'w-5 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="text-sm font-medium text-[#D6DDF0] hover:text-white transition-colors px-3 py-2 cursor-pointer"
          >
            Sign In
          </button>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#655BFA]/30 hover:shadow-[#655BFA]/45 hover:brightness-110 transition-all"
          >
            Request a Demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#101629]/98 backdrop-blur-2xl">
          <div className="mx-auto max-w-7xl px-4 py-5 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === link.href
                    ? 'bg-[#655BFA]/20 text-white border border-[#655BFA]/40'
                    : 'text-[#929CB3] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 mt-3 border-t border-white/10 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSignIn();
                }}
                className="w-full rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Sign In
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
              >
                Request a Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
