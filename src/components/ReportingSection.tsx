import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, BarChart3, Check } from 'lucide-react';
import { DEPARTMENT_PERFORMANCE, SAMPLE_DECISIONS, SAMPLE_KPIS, SAMPLE_OBSERVATIONS } from '../data/sampleData';

const REPORT_TYPES = [
  'KPI performance reports',
  'Department performance reports',
  'Historical comparisons',
  'Business metric summaries',
  'Decision history reports',
  'Follow-up action reports',
  'Reporting period summaries',
];

export const ReportingSection: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState(REPORT_TYPES[0]);
  const [exported, setExported] = useState(false);

  const handleExportCsv = () => {
    const headers = ['KPI Name', 'Category', 'Department', 'Current Value', 'Target Value', 'Performance %', 'Status', 'Period'];
    const rows = SAMPLE_KPIS.map((k) => [
      k.name,
      k.category,
      k.department,
      k.currentValue,
      k.targetValue,
      `${k.performancePct}%`,
      k.status,
      k.reportingPeriod,
    ]);
    const csvContent = [
      '# Nerqiva Illustrative Sample Report (Not Live Production Data)',
      `# Report Type: ${selectedReport}`,
      headers.join(','),
      ...rows.map((r) => r.map((v) => `"${v}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nerqiva-sample-report-q4-2026.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <section id="reporting" className="bg-[#F3F5FA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Heading & Report Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#655BFA]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#655BFA]">
                Business Reporting
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101629] leading-[1.15]">
              Turn Performance Records Into Clear Business Reports.
              <span className="ml-3 inline-block h-[3px] w-10 align-middle rounded-full bg-[#101629]" />
            </h2>

            <p className="text-base text-[#525E78] leading-relaxed">
              Prepare executive-ready reporting packages that unite KPI attainment, departmental comparisons,
              analytical observations, and linked decision records in a consistent structure.
            </p>

            {/* Selectable Report Types */}
            <div className="space-y-2">
              {REPORT_TYPES.map((rep) => {
                const active = selectedReport === rep;
                return (
                  <button
                    key={rep}
                    type="button"
                    onClick={() => setSelectedReport(rep)}
                    className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#101629] text-white shadow-md'
                        : 'bg-white text-[#33405C] border border-[#101629]/8 hover:border-[#655BFA]/40'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className={`h-4 w-4 ${active ? 'text-[#35C6DE]' : 'text-[#655BFA]'}`} />
                      <span className="capitalize">{rep}</span>
                    </span>
                    {active && <CheckCircle2 className="h-4 w-4 text-[#35C6DE]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Large Sample Report Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#101629]/10 shadow-[0_28px_70px_-24px_rgba(16,22,41,0.18)] overflow-hidden">
              {/* Report Document Header */}
              <div className="bg-[#101629] px-6 py-5 text-white flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-mono-num uppercase tracking-wider text-[#35C6DE]">
                    Illustrative Sample Report &bull; Q4 2026
                  </p>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold capitalize">{selectedReport}</h3>
                </div>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#655BFA] to-[#3978F6] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer shadow-md"
                >
                  {exported ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
                  {exported ? 'Sample CSV Exported' : 'Export Sample CSV'}
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Top KPI Summary Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Total Revenue', val: '$2.4M' },
                    { label: 'Net Profit', val: '$1.54M' },
                    { label: 'Active KPIs', val: '48' },
                    { label: 'Open Decisions', val: '14' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-[#F3F5FA] p-3.5 border border-[#101629]/6">
                      <p className="text-[11px] text-[#64708A]">{item.label}</p>
                      <p className="mt-1 font-display font-mono-num text-lg font-bold text-[#101629]">{item.val}</p>
                    </div>
                  ))}
                </div>

                {/* Department Comparison Bars */}
                <div className="rounded-2xl border border-[#101629]/8 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#101629] flex items-center gap-1.5">
                      <BarChart3 className="h-4 w-4 text-[#655BFA]" /> Department Performance Comparison
                    </h4>
                    <span className="text-[11px] font-mono-num text-[#64708A]">Target Attainment %</span>
                  </div>
                  <div className="space-y-2.5">
                    {DEPARTMENT_PERFORMANCE.map((d) => (
                      <div key={d.department} className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-4 font-medium text-[#33405C] truncate">{d.department}</span>
                        <div className="col-span-6 h-2 rounded-full bg-[#F3F5FA] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${d.score}%`, backgroundColor: d.color }}
                          />
                        </div>
                        <span className="col-span-2 text-right font-mono-num font-bold text-[#101629]">{d.score}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Analytical Observations & Decision References */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#F3F5FA] p-4 border border-[#101629]/6 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#655BFA]">
                      Documented Observation ({SAMPLE_OBSERVATIONS[0].id})
                    </p>
                    <p className="text-xs font-semibold text-[#101629]">{SAMPLE_OBSERVATIONS[0].title}</p>
                    <p className="text-[11px] text-[#525E78] leading-relaxed">{SAMPLE_OBSERVATIONS[0].summary}</p>
                  </div>

                  <div className="rounded-2xl bg-[#101629] p-4 text-white space-y-2">
                    <p className="text-[10px] font-mono-num uppercase tracking-wider text-[#35C6DE]">
                      Linked Decision ({SAMPLE_DECISIONS[0].id})
                    </p>
                    <p className="text-xs font-bold text-white">{SAMPLE_DECISIONS[0].title}</p>
                    <p className="text-[11px] text-[#C7D0E6] leading-relaxed">
                      Owner: {SAMPLE_DECISIONS[0].owner} &bull; Follow-up progress: {SAMPLE_DECISIONS[0].progressPct}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
