import React, { useState } from 'react';
import { Lock, Mail, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { NerqivaLogo } from './Navbar';

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ open, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Please enter your workspace password (at least 6 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090D1A]/75 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#141B34] p-7 sm:p-8 text-white shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 rounded-full p-2 text-[#929CB3] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          aria-label="Close sign in dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6">
          <NerqivaLogo dark />
          <h2 id="signin-modal-title" className="mt-5 font-display text-2xl font-bold text-white">
            Sign in to Nerqiva
          </h2>
          <p className="mt-1.5 text-sm text-[#929CB3]">
            Access your organization&apos;s decision intelligence workspace.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-[#35C6DE]/30 bg-[#35C6DE]/10 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#35C6DE]" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">
              Preview Environment Notice
            </h3>
            <p className="mt-2 text-sm text-[#C7D0E6] leading-relaxed">
              This public website provides an interactive product demonstration. To provision an organization
              workspace on <span className="font-semibold text-white">nerqiva.net</span>, please submit a demo
              request.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center">
              <a
                href="#live-demo"
                onClick={resetAndClose}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Explore Live Demo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={resetAndClose}
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                Request Workspace
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="signin-email" className="block text-xs font-semibold uppercase tracking-wider text-[#929CB3] mb-1.5">
                Business Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#929CB3]" />
                <input
                  id="signin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-white/15 bg-[#101629] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#6E7A96] focus:border-[#655BFA] focus:outline-none focus:ring-2 focus:ring-[#655BFA]/30"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signin-password" className="block text-xs font-semibold uppercase tracking-wider text-[#929CB3] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#929CB3]" />
                <input
                  id="signin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-white/15 bg-[#101629] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#6E7A96] focus:border-[#655BFA] focus:outline-none focus:ring-2 focus:ring-[#655BFA]/30"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] py-3 text-sm font-semibold text-white shadow-lg shadow-[#655BFA]/25 hover:brightness-110 transition-all cursor-pointer"
            >
              Sign In
            </button>

            <p className="text-center text-xs text-[#929CB3] pt-1">
              Want to explore without an account?{' '}
              <a href="#live-demo" onClick={resetAndClose} className="text-[#35C6DE] hover:underline font-medium">
                Try the interactive demo
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
