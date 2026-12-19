import React, { useState } from 'react';
import { Send, CalendarCheck, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';

interface ContactFormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  jobRole: string;
  industry: string;
  organizationSize: string;
  departmentCount: string;
  mainChallenge: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  jobRole: '',
  industry: '',
  organizationSize: '',
  departmentCount: '',
  mainChallenge: '',
  subject: '',
  message: '',
};

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submittedAction, setSubmittedAction] = useState<'demo' | 'message'>('demo');

  const updateField = (key: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail)) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!form.jobRole.trim()) nextErrors.jobRole = 'Job role is required.';
    if (!form.industry.trim()) nextErrors.industry = 'Please select or enter an industry.';
    if (!form.organizationSize.trim()) nextErrors.organizationSize = 'Please select organization size.';
    if (!form.departmentCount.trim()) nextErrors.departmentCount = 'Please indicate number of departments.';
    if (!form.mainChallenge.trim()) nextErrors.mainChallenge = 'Please select your main business challenge.';
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (action: 'demo' | 'message') => {
    setSubmittedAction(action);
    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 850);
  };

  const inputBase =
    'w-full rounded-xl border bg-[#0E1529] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E7B98] focus:outline-none focus:ring-2 focus:ring-[#655BFA]/40 transition-colors';

  return (
    <section id="contact" className="nq-dark-section py-20 lg:py-28 text-white relative overflow-hidden">
      <div className="nq-grid-pattern pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#35C6DE]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#35C6DE]">
                Request a Demo &amp; Consultation
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15]">
              Let&apos;s Make Your Business Decisions More Informed.
            </h2>

            <p className="text-base text-[#B5C0D8] leading-relaxed">
              Discover how Nerqiva helps organizations organize performance metrics, understand business results,
              and connect analysis with structured management decisions.
            </p>

            <div className="glass-dark rounded-3xl p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-white">What to Expect in Your Walkthrough</h3>
              <ul className="space-y-3 text-sm text-[#C7D0E6]">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#35C6DE] mt-0.5 shrink-0" />
                  <span>Review of your current KPI structures, datasets, and reporting cycles</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#9A86F8] mt-0.5 shrink-0" />
                  <span>Guided walkthrough of departmental dashboards and observation logs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#3978F6] mt-0.5 shrink-0" />
                  <span>Scoping for decision management workflows, follow-up tracking, and onboarding</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="glass-dark rounded-3xl p-6 sm:p-8">
              {status === 'success' ? (
                <div className="py-10 text-center space-y-4">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {submittedAction === 'demo' ? 'Demo Request Received' : 'Message Submitted'}
                  </h3>
                  <p className="text-sm text-[#C7D0E6] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-white">{form.fullName}</span>. Your inquiry for{' '}
                    <span className="font-semibold text-white">{form.companyName}</span> has been recorded for
                    follow-up at <span className="font-mono-num text-[#35C6DE]">{form.businessEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setStatus('idle');
                    }}
                    className="mt-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit('demo');
                  }}
                  noValidate
                  className="space-y-4"
                >
                  {status === 'error' && Object.keys(errors).length > 0 && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>Please review and complete the highlighted required fields before submitting.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Your full name"
                        className={`${inputBase} ${errors.fullName ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      />
                      {errors.fullName && <p className="mt-1 text-[11px] text-rose-300">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="businessEmail" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="businessEmail"
                        type="email"
                        value={form.businessEmail}
                        onChange={(e) => updateField('businessEmail', e.target.value)}
                        placeholder="you@organization.com"
                        className={`${inputBase} ${errors.businessEmail ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      />
                      {errors.businessEmail && <p className="mt-1 text-[11px] text-rose-300">{errors.businessEmail}</p>}
                    </div>

                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Company Name *
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="Organization name"
                        className={`${inputBase} ${errors.companyName ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      />
                      {errors.companyName && <p className="mt-1 text-[11px] text-rose-300">{errors.companyName}</p>}
                    </div>

                    <div>
                      <label htmlFor="jobRole" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Job Role *
                      </label>
                      <input
                        id="jobRole"
                        type="text"
                        value={form.jobRole}
                        onChange={(e) => updateField('jobRole', e.target.value)}
                        placeholder="e.g., Head of Analytics, COO"
                        className={`${inputBase} ${errors.jobRole ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      />
                      {errors.jobRole && <p className="mt-1 text-[11px] text-rose-300">{errors.jobRole}</p>}
                    </div>

                    <div>
                      <label htmlFor="industry" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Industry *
                      </label>
                      <select
                        id="industry"
                        value={form.industry}
                        onChange={(e) => updateField('industry', e.target.value)}
                        className={`${inputBase} ${errors.industry ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      >
                        <option value="" className="bg-[#101629]">Select industry</option>
                        <option value="Financial Services" className="bg-[#101629]">Financial Services</option>
                        <option value="Technology & SaaS" className="bg-[#101629]">Technology &amp; SaaS</option>
                        <option value="Manufacturing & Operations" className="bg-[#101629]">Manufacturing &amp; Operations</option>
                        <option value="Retail & Commerce" className="bg-[#101629]">Retail &amp; Commerce</option>
                        <option value="Healthcare & Life Sciences" className="bg-[#101629]">Healthcare &amp; Life Sciences</option>
                        <option value="Professional Services" className="bg-[#101629]">Professional Services</option>
                        <option value="Other" className="bg-[#101629]">Other</option>
                      </select>
                      {errors.industry && <p className="mt-1 text-[11px] text-rose-300">{errors.industry}</p>}
                    </div>

                    <div>
                      <label htmlFor="organizationSize" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Organization Size *
                      </label>
                      <select
                        id="organizationSize"
                        value={form.organizationSize}
                        onChange={(e) => updateField('organizationSize', e.target.value)}
                        className={`${inputBase} ${errors.organizationSize ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      >
                        <option value="" className="bg-[#101629]">Select team size</option>
                        <option value="1-25" className="bg-[#101629]">1 – 25 employees</option>
                        <option value="26-100" className="bg-[#101629]">26 – 100 employees</option>
                        <option value="101-500" className="bg-[#101629]">101 – 500 employees</option>
                        <option value="501-2000" className="bg-[#101629]">501 – 2,000 employees</option>
                        <option value="2000+" className="bg-[#101629]">2,000+ employees</option>
                      </select>
                      {errors.organizationSize && <p className="mt-1 text-[11px] text-rose-300">{errors.organizationSize}</p>}
                    </div>

                    <div>
                      <label htmlFor="departmentCount" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Number of Departments *
                      </label>
                      <select
                        id="departmentCount"
                        value={form.departmentCount}
                        onChange={(e) => updateField('departmentCount', e.target.value)}
                        className={`${inputBase} ${errors.departmentCount ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      >
                        <option value="" className="bg-[#101629]">Select departments</option>
                        <option value="1-3" className="bg-[#101629]">1 – 3 departments</option>
                        <option value="4-8" className="bg-[#101629]">4 – 8 departments</option>
                        <option value="9-15" className="bg-[#101629]">9 – 15 departments</option>
                        <option value="15+" className="bg-[#101629]">15+ departments</option>
                      </select>
                      {errors.departmentCount && <p className="mt-1 text-[11px] text-rose-300">{errors.departmentCount}</p>}
                    </div>

                    <div>
                      <label htmlFor="mainChallenge" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                        Main Business Challenge *
                      </label>
                      <select
                        id="mainChallenge"
                        value={form.mainChallenge}
                        onChange={(e) => updateField('mainChallenge', e.target.value)}
                        className={`${inputBase} ${errors.mainChallenge ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                      >
                        <option value="" className="bg-[#101629]">Select primary challenge</option>
                        <option value="Inconsistent KPI definitions" className="bg-[#101629]">Inconsistent KPI definitions</option>
                        <option value="Fragmented spreadsheets & reports" className="bg-[#101629]">Fragmented spreadsheets &amp; reports</option>
                        <option value="Comparing reporting periods" className="bg-[#101629]">Comparing reporting periods</option>
                        <option value="Connecting analysis to decisions" className="bg-[#101629]">Connecting analysis to decisions</option>
                        <option value="Tracking follow-up actions" className="bg-[#101629]">Tracking follow-up actions</option>
                      </select>
                      {errors.mainChallenge && <p className="mt-1 text-[11px] text-rose-300">{errors.mainChallenge}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      placeholder="e.g., Enterprise Decision Intelligence Demo Request"
                      className={`${inputBase} ${errors.subject ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                    />
                    {errors.subject && <p className="mt-1 text-[11px] text-rose-300">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#C7D0E6] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Share your reporting cadence, KPI tracking goals, or questions for our team..."
                      className={`${inputBase} resize-none ${errors.message ? 'border-rose-400' : 'border-white/15 focus:border-[#655BFA]'}`}
                    />
                    {errors.message && <p className="mt-1 text-[11px] text-rose-300">{errors.message}</p>}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#655BFA]/30 hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                    >
                      {status === 'loading' && submittedAction === 'demo' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CalendarCheck className="h-4 w-4" />
                      )}
                      Request a Demo
                    </button>

                    <button
                      type="button"
                      disabled={status === 'loading'}
                      onClick={() => handleSubmit('message')}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/12 disabled:opacity-60 transition-all cursor-pointer"
                    >
                      {status === 'loading' && submittedAction === 'message' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
