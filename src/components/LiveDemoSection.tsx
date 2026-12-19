import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Database,
  SlidersHorizontal,
  Target,
  BarChart3,
  FileSearch,
  GitBranch,
  CheckSquare,
  FileText,
  Settings,
  Search,
  Bell,
  RotateCcw,
  Calendar,
  Building2,
  Info,
  TrendingUp,
  ChevronRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import {
  DEPARTMENTS,
  REPORTING_PERIODS,
  PERIOD_MULTIPLIERS,
  MONTHLY_PERFORMANCE,
  DEPARTMENT_PERFORMANCE,
  SAMPLE_DATASETS,
  SAMPLE_KPIS,
  SAMPLE_OBSERVATIONS,
  SAMPLE_DECISIONS,
  SAMPLE_ACTIONS,
  type Department,
  type ReportingPeriod,
  type ActionPlanRecord,
} from '../data/sampleData';

type SidebarTab =
  | 'Overview'
  | 'Datasets'
  | 'Business Metrics'
  | 'KPI Management'
  | 'Analytics'
  | 'Observations'
  | 'Decisions'
  | 'Action Plans'
  | 'Reports'
  | 'Settings';

const SIDEBAR_ITEMS: { id: SidebarTab; icon: React.ElementType }[] = [
  { id: 'Overview', icon: LayoutDashboard },
  { id: 'Datasets', icon: Database },
  { id: 'Business Metrics', icon: SlidersHorizontal },
  { id: 'KPI Management', icon: Target },
  { id: 'Analytics', icon: BarChart3 },
  { id: 'Observations', icon: FileSearch },
  { id: 'Decisions', icon: GitBranch },
  { id: 'Action Plans', icon: CheckSquare },
  { id: 'Reports', icon: FileText },
  { id: 'Settings', icon: Settings },
];

const formatCurrency = (valInM: number) => {
  if (valInM >= 1) return `$${valInM.toFixed(2).replace(/\.00$/, '')}M`;
  return `$${Math.round(valInM * 1000)}K`;
};

const statusBadgeClass = (status: string) => {
  switch (status) {
    case 'Exceeded':
    case 'Verified':
    case 'Completed':
    case 'On Track':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    case 'Watch':
    case 'In Review':
    case 'In Progress':
    case 'Updated':
    case 'Approved':
      return 'bg-[#35C6DE]/15 text-[#35C6DE] border-[#35C6DE]/30';
    case 'Under Review':
    case 'Planned':
      return 'bg-[#9A86F8]/15 text-[#C4BAFF] border-[#9A86F8]/30';
    case 'Below Target':
    case 'At Risk':
    case 'Critical':
      return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
    default:
      return 'bg-white/10 text-[#C7D0E6] border-white/15';
  }
};

export const LiveDemoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SidebarTab>('Overview');
  const [department, setDepartment] = useState<Department>('All Departments');
  const [period, setPeriod] = useState<ReportingPeriod>('Q4 2026');
  const [globalSearch, setGlobalSearch] = useState('');
  const [datasetSearch, setDatasetSearch] = useState('');
  const [selectedKpiId, setSelectedKpiId] = useState<string>(SAMPLE_KPIS[0].id);
  const [selectedObsId, setSelectedObsId] = useState<string>(SAMPLE_OBSERVATIONS[0].id);
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>(SAMPLE_DECISIONS[0].id);
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>(SAMPLE_DATASETS[0].id);
  const [actionFilter, setActionFilter] = useState<'All' | ActionPlanRecord['status']>('All');
  const [actionsState, setActionsState] = useState<ActionPlanRecord[]>(SAMPLE_ACTIONS);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const resetDemo = () => {
    setActiveTab('Overview');
    setDepartment('All Departments');
    setPeriod('Q4 2026');
    setGlobalSearch('');
    setDatasetSearch('');
    setSelectedKpiId(SAMPLE_KPIS[0].id);
    setSelectedObsId(SAMPLE_OBSERVATIONS[0].id);
    setSelectedDecisionId(SAMPLE_DECISIONS[0].id);
    setSelectedDatasetId(SAMPLE_DATASETS[0].id);
    setActionFilter('All');
    setActionsState(SAMPLE_ACTIONS);
    setHoveredMonth(null);
    setNotificationsOpen(false);
  };

  const deptFactor = useMemo(() => {
    if (department === 'All Departments') return 1;
    const map: Record<Exclude<Department, 'All Departments'>, number> = {
      Executive: 1,
      Sales: 0.38,
      Finance: 0.22,
      Operations: 0.18,
      'Customer Success': 0.12,
      Marketing: 0.1,
    };
    return map[department];
  }, [department]);

  const periodFactor = PERIOD_MULTIPLIERS[period];

  const overviewStats = useMemo(() => {
    const isDefault = department === 'All Departments' && period === 'Q4 2026';
    const rev = isDefault ? 2.4 : 2.4 * deptFactor * periodFactor;
    const exp = isDefault ? 0.86 : 0.86 * deptFactor * periodFactor;
    const profit = rev - exp;
    const kpiCount = isDefault ? 48 : Math.max(6, Math.round(48 * deptFactor));
    const metricCount = isDefault ? 126 : Math.max(18, Math.round(126 * deptFactor));
    const openDec = isDefault ? 14 : Math.max(2, Math.round(14 * deptFactor));

    return [
      { label: 'Total Revenue', value: isDefault ? '$2.4M' : formatCurrency(rev), sub: `${period} illustrative`, tab: 'Analytics' as SidebarTab },
      { label: 'Total Expenses', value: isDefault ? '$860K' : formatCurrency(exp), sub: 'Within 0.4% budget', tab: 'Analytics' as SidebarTab },
      { label: 'Net Profit', value: isDefault ? '$1.54M' : formatCurrency(profit), sub: '64.2% operating margin', tab: 'Analytics' as SidebarTab },
      { label: 'Active KPIs', value: String(kpiCount), sub: 'Across departments', tab: 'KPI Management' as SidebarTab },
      { label: 'Business Metrics', value: String(metricCount), sub: 'Structured indicators', tab: 'Business Metrics' as SidebarTab },
      { label: 'Open Decisions', value: String(openDec), sub: 'Linked to observations', tab: 'Decisions' as SidebarTab },
    ];
  }, [department, period, deptFactor, periodFactor]);

  const query = globalSearch.trim().toLowerCase();

  const filteredDatasets = useMemo(() => {
    const q = (datasetSearch || globalSearch).trim().toLowerCase();
    return SAMPLE_DATASETS.filter((ds) => {
      const deptMatch = department === 'All Departments' || ds.department === department;
      const searchMatch =
        !q ||
        ds.name.toLowerCase().includes(q) ||
        ds.category.toLowerCase().includes(q) ||
        ds.department.toLowerCase().includes(q);
      return deptMatch && searchMatch;
    });
  }, [department, datasetSearch, globalSearch]);

  const filteredKpis = useMemo(() => {
    return SAMPLE_KPIS.filter((k) => {
      const deptMatch = department === 'All Departments' || k.department === department;
      const searchMatch =
        !query ||
        k.name.toLowerCase().includes(query) ||
        k.category.toLowerCase().includes(query) ||
        k.department.toLowerCase().includes(query);
      return deptMatch && searchMatch;
    });
  }, [department, query]);

  const filteredObservations = useMemo(() => {
    return SAMPLE_OBSERVATIONS.filter((o) => {
      const deptMatch = department === 'All Departments' || o.department === department;
      const searchMatch =
        !query ||
        o.title.toLowerCase().includes(query) ||
        o.relatedKpi.toLowerCase().includes(query) ||
        o.department.toLowerCase().includes(query);
      return deptMatch && searchMatch;
    });
  }, [department, query]);

  const filteredDecisions = useMemo(() => {
    return SAMPLE_DECISIONS.filter((d) => {
      const deptMatch = department === 'All Departments' || d.department === department;
      const searchMatch =
        !query ||
        d.title.toLowerCase().includes(query) ||
        d.id.toLowerCase().includes(query) ||
        d.relatedKpi.toLowerCase().includes(query);
      return deptMatch && searchMatch;
    });
  }, [department, query]);

  const filteredActions = useMemo(() => {
    return actionsState.filter((a) => {
      const deptMatch = department === 'All Departments' || a.department === department;
      const statusMatch = actionFilter === 'All' || a.status === actionFilter;
      const searchMatch =
        !query ||
        a.title.toLowerCase().includes(query) ||
        a.assignedPerson.toLowerCase().includes(query) ||
        a.relatedDecision.toLowerCase().includes(query);
      return deptMatch && statusMatch && searchMatch;
    });
  }, [actionsState, department, actionFilter, query]);

  const selectedKpi =
    filteredKpis.find((k) => k.id === selectedKpiId) || filteredKpis[0] || SAMPLE_KPIS[0];
  const selectedObs =
    filteredObservations.find((o) => o.id === selectedObsId) || filteredObservations[0] || SAMPLE_OBSERVATIONS[0];
  const selectedDecision =
    filteredDecisions.find((d) => d.id === selectedDecisionId) || filteredDecisions[0] || SAMPLE_DECISIONS[0];
  const selectedDataset =
    filteredDatasets.find((ds) => ds.id === selectedDatasetId) || filteredDatasets[0] || SAMPLE_DATASETS[0];

  const cycleActionStatus = (id: string) => {
    const order: ActionPlanRecord['status'][] = ['Planned', 'In Progress', 'Completed', 'At Risk'];
    setActionsState((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const nextStatus = order[(order.indexOf(a.status) + 1) % order.length];
        const nextProgress =
          nextStatus === 'Completed' ? 100 : nextStatus === 'Planned' ? 15 : nextStatus === 'At Risk' ? 40 : 65;
        return { ...a, status: nextStatus, progress: nextProgress };
      })
    );
  };

  const chartSeries = useMemo(() => {
    return MONTHLY_PERFORMANCE.map((pt) => ({
      ...pt,
      revenue: Math.round(pt.revenue * deptFactor * (period === 'FY 2026' ? 2 : periodFactor)),
      expenses: Math.round(pt.expenses * deptFactor * (period === 'FY 2026' ? 2 : periodFactor)),
      profit: Math.round(pt.profit * deptFactor * (period === 'FY 2026' ? 2 : periodFactor)),
    }));
  }, [deptFactor, period, periodFactor]);

  const maxChartVal = Math.max(...chartSeries.map((c) => c.revenue), 100);

  return (
    <section id="live-demo" className="nq-dark-section py-20 lg:py-28 text-white relative overflow-hidden">
      <div className="nq-grid-pattern pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#35C6DE]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#35C6DE]">
                Interactive Product Demonstration
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15]">
              See How Better-Structured Insights Support Better Decisions.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#35C6DE]/35 bg-[#35C6DE]/10 px-3.5 py-1.5 text-xs font-medium text-[#35C6DE]">
              <Info className="h-3.5 w-3.5" />
              Illustrative Sample Data Only
            </span>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/12 hover:border-[#655BFA]/60 transition-all cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demonstration
            </button>
          </div>
        </div>

        {/* Enterprise SaaS Application Frame */}
        <div className="rounded-3xl border border-white/15 bg-[#0D1325]/95 shadow-[0_36px_100px_-24px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-xl">
          {/* App Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121933] px-4 sm:px-6 py-3.5">
            <div className="flex items-center gap-3 min-w-0 flex-1 max-w-md">
              <div className="hidden sm:flex items-center gap-1.5 mr-1">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
              </div>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#929CB3]" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="Search KPIs, datasets, observations, decisions..."
                  aria-label="Global workspace search"
                  className="w-full rounded-xl border border-white/10 bg-[#0B1020] pl-9 pr-3 py-1.5 text-xs text-white placeholder:text-[#6E7B98] focus:border-[#655BFA] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Department Selector */}
              <div className="relative flex items-center">
                <Building2 className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#9A86F8]" />
                <select
                  aria-label="Filter by department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                  className="rounded-xl border border-white/12 bg-[#0B1020] pl-8 pr-7 py-1.5 text-xs font-medium text-white focus:border-[#655BFA] focus:outline-none cursor-pointer"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept} className="bg-[#101629]">
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reporting Period Selector */}
              <div className="relative flex items-center">
                <Calendar className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#35C6DE]" />
                <select
                  aria-label="Filter by reporting period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as ReportingPeriod)}
                  className="rounded-xl border border-white/12 bg-[#0B1020] pl-8 pr-7 py-1.5 text-xs font-medium text-white focus:border-[#655BFA] focus:outline-none cursor-pointer"
                >
                  {REPORTING_PERIODS.map((p) => (
                    <option key={p} value={p} className="bg-[#101629]">
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Notifications Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotificationsOpen((prev) => !prev)}
                  aria-label="Workspace notifications"
                  className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-[#0B1020] text-[#C7D0E6] hover:text-white hover:border-[#655BFA]/60 transition-colors cursor-pointer"
                >
                  <Bell className="h-3.5 w-3.5" />
                  <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#35C6DE]" />
                </button>
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-white/15 bg-[#151C36] p-3.5 shadow-2xl z-30 text-xs">
                    <p className="font-display font-semibold text-white mb-2">Recent Sample Activity</p>
                    <ul className="space-y-2 text-[#B5C0D8]">
                      <li className="rounded-xl bg-white/5 p-2">
                        <span className="text-[#35C6DE] font-mono-num">DEC-1024</span> updated to 68% follow-up progress.
                      </li>
                      <li className="rounded-xl bg-white/5 p-2">
                        <span className="text-[#9A86F8] font-mono-num">OBS-301</span> logged for Q4 Sales Conversion review.
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* User Profile Pill */}
              <div className="hidden md:flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B1020] px-2.5 py-1">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#655BFA] to-[#35C6DE] text-[10px] font-bold text-white">
                  DI
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-white">Demo Analyst</p>
                  <p className="text-[9px] text-[#929CB3]">Workspace Preview</p>
                </div>
              </div>
            </div>
          </div>

          {/* App Body: Sidebar + Main Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3 xl:col-span-2 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#101629] p-3">
              <nav
                aria-label="Demo Dashboard Navigation"
                className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible nq-scroll pb-1 lg:pb-0"
              >
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#655BFA]/30 to-[#3978F6]/20 text-white border border-[#655BFA]/45 shadow-sm'
                          : 'text-[#929CB3] hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#35C6DE]' : 'text-[#7F8BA6]'}`} />
                      <span>{item.id}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main Dashboard Content Area */}
            <div className="lg:col-span-9 xl:col-span-10 p-4 sm:p-6 bg-[#0B1020]/70 space-y-6">
              {/* Active View Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/8">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{activeTab}</h3>
                  <p className="text-xs text-[#929CB3]">
                    Scope: <span className="text-white font-medium">{department}</span> &bull; Period:{' '}
                    <span className="text-[#35C6DE] font-mono-num">{period}</span> &bull; Illustrative demonstration data
                  </p>
                </div>
              </div>

              {/* VIEW: OVERVIEW */}
              {activeTab === 'Overview' && (
                <div className="space-y-6">
                  {/* 6 Executive Overview Metric Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
                    {overviewStats.map((stat) => (
                      <button
                        key={stat.label}
                        type="button"
                        onClick={() => setActiveTab(stat.tab)}
                        className="group text-left rounded-2xl border border-white/10 bg-[#141B34]/90 p-3.5 hover:border-[#655BFA]/60 hover:bg-[#192242] transition-all cursor-pointer"
                      >
                        <p className="text-[11px] font-medium text-[#929CB3]">{stat.label}</p>
                        <p className="mt-1.5 font-display font-mono-num text-xl sm:text-2xl font-bold text-white">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-[10px] text-[#35C6DE] flex items-center justify-between">
                          <span className="truncate">{stat.sub}</span>
                          <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </p>
                      </button>
                    ))}
                  </div>

                  {/* Performance Chart + Department Comparison */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                    {/* Monthly Revenue / Expenses / Profit Interactive Chart */}
                    <div className="xl:col-span-8 rounded-2xl border border-white/10 bg-[#141B34]/85 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div>
                          <h4 className="font-display text-sm font-bold text-white">
                            Monthly Financial Performance (Illustrative)
                          </h4>
                          <p className="text-[11px] text-[#929CB3]">
                            Hover bars to inspect Revenue, Expenses, and Net Profit ($K)
                          </p>
                        </div>
                        <div className="flex items-center gap-3 text-[11px]">
                          <span className="flex items-center gap-1.5 text-[#C7D0E6]">
                            <span className="h-2.5 w-2.5 rounded-sm bg-[#655BFA]" /> Revenue
                          </span>
                          <span className="flex items-center gap-1.5 text-[#C7D0E6]">
                            <span className="h-2.5 w-2.5 rounded-sm bg-[#35C6DE]" /> Net Profit
                          </span>
                          <span className="flex items-center gap-1.5 text-[#C7D0E6]">
                            <span className="h-2.5 w-2.5 rounded-sm bg-[#3978F6]/60" /> Expenses
                          </span>
                        </div>
                      </div>

                      <div className="relative h-52 flex items-end gap-3 sm:gap-5 pt-6 pb-2 px-1">
                        {chartSeries.map((point, idx) => {
                          const revH = Math.max(12, Math.round((point.revenue / maxChartVal) * 100));
                          const profH = Math.max(8, Math.round((point.profit / maxChartVal) * 100));
                          const expH = Math.max(6, Math.round((point.expenses / maxChartVal) * 100));
                          const isHovered = hoveredMonth === idx;
                          return (
                            <div
                              key={point.month}
                              onMouseEnter={() => setHoveredMonth(idx)}
                              onMouseLeave={() => setHoveredMonth(null)}
                              className="relative flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
                            >
                              {isHovered && (
                                <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-20 whitespace-nowrap rounded-xl border border-[#655BFA]/50 bg-[#0D1325] px-3 py-2 text-[10px] shadow-xl">
                                  <p className="font-bold text-white mb-0.5">{point.month} ({period})</p>
                                  <p className="text-[#C4BAFF] font-mono-num">Rev: ${point.revenue}K</p>
                                  <p className="text-[#35C6DE] font-mono-num">Profit: ${point.profit}K</p>
                                  <p className="text-[#929CB3] font-mono-num">Exp: ${point.expenses}K</p>
                                </div>
                              )}
                              <div className="w-full flex items-end justify-center gap-1 h-40">
                                <div
                                  className="w-1/3 rounded-t-md bg-gradient-to-t from-[#655BFA] to-[#9A86F8] transition-all duration-300 group-hover:brightness-115"
                                  style={{ height: `${revH}%` }}
                                />
                                <div
                                  className="w-1/3 rounded-t-md bg-gradient-to-t from-[#3978F6] to-[#35C6DE] transition-all duration-300 group-hover:brightness-115"
                                  style={{ height: `${profH}%` }}
                                />
                                <div
                                  className="w-1/3 rounded-t-md bg-[#3978F6]/45 transition-all duration-300 group-hover:bg-[#3978F6]/70"
                                  style={{ height: `${expH}%` }}
                                />
                              </div>
                              <span className="mt-2 text-[11px] font-mono-num text-[#929CB3] group-hover:text-white">
                                {point.month}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Department Performance Scorecard */}
                    <div className="xl:col-span-4 rounded-2xl border border-white/10 bg-[#141B34]/85 p-5 space-y-4">
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">Department Performance</h4>
                        <p className="text-[11px] text-[#929CB3]">KPI attainment index by unit</p>
                      </div>
                      <div className="space-y-3.5">
                        {DEPARTMENT_PERFORMANCE.map((d) => (
                          <div key={d.department} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#D6DDF0] font-medium">{d.department}</span>
                              <span className="font-mono-num text-white font-semibold">{d.score}%</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{ width: `${d.score}%`, backgroundColor: d.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Split: Highlighted Observation + Active Decision */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-white/10 bg-[#141B34]/85 p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#35C6DE]">
                            Recent Analytical Observation • {SAMPLE_OBSERVATIONS[0].id}
                          </span>
                          <span className="text-[10px] text-[#929CB3]">{SAMPLE_OBSERVATIONS[0].department}</span>
                        </div>
                        <p className="font-display text-sm font-bold text-white">
                          &ldquo;{SAMPLE_OBSERVATIONS[0].title}&rdquo;
                        </p>
                        <p className="text-xs text-[#929CB3] leading-relaxed">
                          {SAMPLE_OBSERVATIONS[0].summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('Observations')}
                        className="self-start text-xs font-semibold text-[#35C6DE] hover:underline cursor-pointer"
                      >
                        Inspect all observations →
                      </button>
                    </div>

                    <div className="rounded-2xl border border-[#655BFA]/35 bg-[#655BFA]/10 p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#C4BAFF]">
                            Featured Decision • {SAMPLE_DECISIONS[0].id}
                          </span>
                          <span className="rounded-full bg-[#35C6DE]/15 px-2 py-0.5 text-[10px] font-semibold text-[#35C6DE]">
                            {SAMPLE_DECISIONS[0].status}
                          </span>
                        </div>
                        <p className="font-display text-sm font-bold text-white">{SAMPLE_DECISIONS[0].title}</p>
                        <p className="text-xs text-[#C7D0E6] leading-relaxed">{SAMPLE_DECISIONS[0].summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('Decisions')}
                        className="self-start text-xs font-semibold text-[#C4BAFF] hover:underline cursor-pointer"
                      >
                        Open decision workspace →
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW: DATASETS */}
              {activeTab === 'Datasets' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="relative w-full sm:w-72">
                      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#929CB3]" />
                      <input
                        type="text"
                        value={datasetSearch}
                        onChange={(e) => setDatasetSearch(e.target.value)}
                        placeholder="Filter datasets by name or category..."
                        className="w-full rounded-xl border border-white/12 bg-[#141B34] pl-9 pr-3 py-2 text-xs text-white placeholder:text-[#6E7B98] focus:border-[#655BFA] focus:outline-none"
                      />
                    </div>
                    <span className="text-xs text-[#929CB3]">
                      Showing <strong className="text-white">{filteredDatasets.length}</strong> structured datasets
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#141B34]/85">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-white/10 bg-[#101629] text-[11px] uppercase tracking-wider text-[#929CB3]">
                        <tr>
                          <th className="px-4 py-3">Dataset Name</th>
                          <th className="px-4 py-3">Category</th>
                          <th className="px-4 py-3">Department</th>
                          <th className="px-4 py-3 text-right">Records</th>
                          <th className="px-4 py-3">Period</th>
                          <th className="px-4 py-3">Last Updated</th>
                          <th className="px-4 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/8">
                        {filteredDatasets.map((ds) => {
                          const isSelected = selectedDataset.id === ds.id;
                          return (
                            <tr
                              key={ds.id}
                              onClick={() => setSelectedDatasetId(ds.id)}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? 'bg-[#655BFA]/15' : 'hover:bg-white/5'
                              }`}
                            >
                              <td className="px-4 py-3 font-semibold text-white">{ds.name}</td>
                              <td className="px-4 py-3 text-[#C7D0E6]">{ds.category}</td>
                              <td className="px-4 py-3 text-[#C7D0E6]">{ds.department}</td>
                              <td className="px-4 py-3 text-right font-mono-num text-white">
                                {ds.records.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 font-mono-num text-[#35C6DE]">{ds.reportingPeriod}</td>
                              <td className="px-4 py-3 font-mono-num text-[#929CB3]">{ds.lastUpdated}</td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadgeClass(
                                    ds.status
                                  )}`}
                                >
                                  {ds.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Selected Dataset Detail Bar */}
                  <div className="rounded-2xl border border-[#655BFA]/30 bg-[#141B34] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-mono-num uppercase text-[#9A86F8]">
                        {selectedDataset.id} &bull; {selectedDataset.sourceType}
                      </p>
                      <p className="font-display text-sm font-bold text-white mt-0.5">{selectedDataset.name}</p>
                      <p className="text-xs text-[#929CB3] mt-1">{selectedDataset.summary}</p>
                    </div>
                    <span className="shrink-0 rounded-xl border border-white/10 bg-[#0B1020] px-3 py-2 text-xs font-mono-num text-[#35C6DE]">
                      {selectedDataset.records.toLocaleString()} rows
                    </span>
                  </div>
                </div>
              )}

              {/* VIEW: BUSINESS METRICS */}
              {activeTab === 'Business Metrics' && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {[
                    { name: 'Quarterly Recognized Revenue', cat: 'Financial', dept: 'Finance', val: '$2.40M', source: 'Financial Performance' },
                    { name: 'Operating Expenditure Ratio', cat: 'Financial', dept: 'Finance', val: '35.8%', source: 'Financial Performance' },
                    { name: 'Enterprise Deal Win Rate', cat: 'Commercial', dept: 'Sales', val: '21.8%', source: 'Sales Performance' },
                    { name: 'Mid-Tier Account Renewal Rate', cat: 'Customer', dept: 'Customer Success', val: '88.5%', source: 'Customer Metrics' },
                    { name: 'Fulfillment SLA Compliance', cat: 'Operational', dept: 'Operations', val: '91.2%', source: 'Operational Records' },
                    { name: 'Qualified Pipeline Velocity', cat: 'Demand', dept: 'Marketing', val: '1.34x', source: 'Marketing Performance' },
                  ]
                    .filter((m) => department === 'All Departments' || m.dept === department)
                    .map((metric) => (
                      <div key={metric.name} className="rounded-2xl border border-white/10 bg-[#141B34]/90 p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="rounded-full bg-[#655BFA]/20 px-2.5 py-0.5 font-semibold text-[#C4BAFF]">
                            {metric.cat}
                          </span>
                          <span className="text-[#929CB3]">{metric.dept}</span>
                        </div>
                        <p className="font-display text-sm font-bold text-white">{metric.name}</p>
                        <p className="font-mono-num text-2xl font-bold text-[#35C6DE]">{metric.val}</p>
                        <p className="text-[11px] text-[#929CB3]">
                          Source Dataset: <span className="text-[#D6DDF0]">{metric.source}</span>
                        </p>
                      </div>
                    ))}
                </div>
              )}

              {/* VIEW: KPI MANAGEMENT */}
              {activeTab === 'KPI Management' && (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                  <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {filteredKpis.map((kpi) => {
                      const active = selectedKpi.id === kpi.id;
                      return (
                        <button
                          key={kpi.id}
                          type="button"
                          onClick={() => setSelectedKpiId(kpi.id)}
                          className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                            active
                              ? 'border-[#655BFA] bg-[#655BFA]/15 shadow-lg shadow-[#655BFA]/15'
                              : 'border-white/10 bg-[#141B34]/85 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#929CB3]">
                              {kpi.category} &bull; {kpi.department}
                            </span>
                            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadgeClass(kpi.status)}`}>
                              {kpi.status}
                            </span>
                          </div>
                          <p className="mt-2 font-display text-sm font-bold text-white">{kpi.name}</p>
                          <div className="mt-2 flex items-baseline justify-between">
                            <span className="font-mono-num text-xl font-bold text-white">{kpi.currentValue}</span>
                            <span className="text-[11px] text-[#929CB3]">Target: {kpi.targetValue}</span>
                          </div>
                          <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE]"
                              style={{ width: `${Math.min(kpi.performancePct, 100)}%` }}
                            />
                          </div>
                          <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#929CB3]">
                            <span>Attainment: {kpi.performancePct}%</span>
                            <span className="text-[#35C6DE]">{kpi.periodDelta}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* KPI Detail Panel */}
                  <div className="xl:col-span-5 rounded-2xl border border-[#655BFA]/35 bg-[#141B34] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono-num text-[#9A86F8]">{selectedKpi.id} &bull; KPI DETAIL</span>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadgeClass(selectedKpi.status)}`}>
                        {selectedKpi.status}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-white">{selectedKpi.name}</h4>
                      <p className="mt-1 text-xs text-[#B5C0D8] leading-relaxed">{selectedKpi.definition}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-xl bg-[#0B1020] p-2.5 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Actual</p>
                        <p className="font-mono-num text-sm font-bold text-white mt-0.5">{selectedKpi.currentValue}</p>
                      </div>
                      <div className="rounded-xl bg-[#0B1020] p-2.5 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Target</p>
                        <p className="font-mono-num text-sm font-bold text-[#35C6DE] mt-0.5">{selectedKpi.targetValue}</p>
                      </div>
                      <div className="rounded-xl bg-[#0B1020] p-2.5 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Score</p>
                        <p className="font-mono-num text-sm font-bold text-[#9A86F8] mt-0.5">{selectedKpi.performancePct}%</p>
                      </div>
                    </div>

                    {/* Historical Trend Bars */}
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold text-[#D6DDF0] flex items-center gap-1.5">
                        <TrendingUp className="h-3.5 w-3.5 text-[#35C6DE]" /> 6-Period Historical Trend
                      </p>
                      <div className="flex items-end gap-2 h-24 rounded-xl bg-[#0B1020] p-3 border border-white/8">
                        {selectedKpi.trend.map((val, i) => {
                          const maxT = Math.max(...selectedKpi.trend);
                          const hPct = Math.max(25, Math.round((val / maxT) * 100));
                          return (
                            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                              <div
                                className="w-full rounded-t-md bg-gradient-to-t from-[#655BFA] to-[#35C6DE]"
                                style={{ height: `${hPct}%` }}
                              />
                              <span className="text-[9px] font-mono-num text-[#929CB3]">P{i + 1}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="text-xs text-[#929CB3] space-y-1 pt-2 border-t border-white/10">
                      <p>Department: <span className="text-white">{selectedKpi.department}</span></p>
                      <p>Owner: <span className="text-white">{selectedKpi.owner}</span></p>
                      <p>Reporting Period: <span className="text-[#35C6DE] font-mono-num">{period}</span></p>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW: ANALYTICS */}
              {activeTab === 'Analytics' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#141B34]/90 p-5 space-y-4">
                    <h4 className="font-display text-sm font-bold text-white">
                      Period Variance Comparison ({period})
                    </h4>
                    <div className="space-y-3">
                      {SAMPLE_KPIS.map((k) => (
                        <div key={k.id} className="rounded-xl bg-[#0B1020] p-3 border border-white/8">
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="font-semibold text-white">{k.name}</span>
                            <span className="font-mono-num text-[#35C6DE]">{k.currentValue} / {k.targetValue}</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#655BFA] via-[#3978F6] to-[#35C6DE]"
                              style={{ width: `${Math.min(k.performancePct, 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#141B34]/90 p-5 space-y-4">
                    <h4 className="font-display text-sm font-bold text-white">Departmental Share Summary</h4>
                    <div className="space-y-3">
                      {DEPARTMENT_PERFORMANCE.map((d) => (
                        <div key={d.department} className="flex items-center justify-between rounded-xl bg-[#0B1020] px-3.5 py-2.5 border border-white/8 text-xs">
                          <div>
                            <p className="font-semibold text-white">{d.department}</p>
                            <p className="text-[10px] text-[#929CB3]">{d.kpiCount} tracked KPIs</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono-num font-bold text-[#35C6DE]">{d.score}%</p>
                            <p className="text-[10px] text-[#929CB3]">Target Score</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW: OBSERVATIONS */}
              {activeTab === 'Observations' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 space-y-3">
                    {filteredObservations.map((obs) => {
                      const active = selectedObs.id === obs.id;
                      return (
                        <button
                          key={obs.id}
                          type="button"
                          onClick={() => setSelectedObsId(obs.id)}
                          className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                            active
                              ? 'border-[#35C6DE] bg-[#35C6DE]/10'
                              : 'border-white/10 bg-[#141B34]/85 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] mb-1.5">
                            <span className="font-mono-num text-[#35C6DE]">{obs.id} &bull; {obs.relatedKpi}</span>
                            <span className="text-[#929CB3]">{obs.createdDate}</span>
                          </div>
                          <p className="font-display text-sm font-bold text-white">{obs.title}</p>
                          <p className="mt-1.5 text-xs text-[#B5C0D8] line-clamp-2">{obs.summary}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#141B34] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono-num uppercase text-[#35C6DE]">
                        Analyst Observation Record
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-white">
                        {selectedObs.department}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-white leading-snug">
                      {selectedObs.title}
                    </h4>
                    <p className="text-xs text-[#C7D0E6] leading-relaxed">{selectedObs.summary}</p>
                    <div className="rounded-xl bg-[#0B1020] p-3.5 border border-white/8 text-xs space-y-1.5">
                      <p className="text-[#929CB3]">Related KPI: <span className="text-white font-medium">{selectedObs.relatedKpi}</span></p>
                      <p className="text-[#929CB3]">Related Dataset: <span className="text-white font-medium">{selectedObs.relatedDataset}</span></p>
                      <p className="text-[#929CB3]">Reporting Period: <span className="text-[#35C6DE] font-mono-num">{selectedObs.reportingPeriod}</span></p>
                      <p className="text-[#929CB3]">Documented By: <span className="text-white">{selectedObs.author}</span></p>
                    </div>
                    <p className="text-[11px] text-[#929CB3] italic">
                      Note: Illustrative analyst-documented observation, not an automatically generated AI conclusion.
                    </p>
                  </div>
                </div>
              )}

              {/* VIEW: DECISIONS */}
              {activeTab === 'Decisions' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-6 space-y-3">
                    {filteredDecisions.map((dec) => {
                      const active = selectedDecision.id === dec.id;
                      return (
                        <button
                          key={dec.id}
                          type="button"
                          onClick={() => setSelectedDecisionId(dec.id)}
                          className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                            active
                              ? 'border-[#655BFA] bg-[#655BFA]/15'
                              : 'border-white/10 bg-[#141B34]/85 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[11px] font-mono-num font-bold text-[#C4BAFF]">{dec.id}</span>
                            <div className="flex items-center gap-1.5">
                              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadgeClass(dec.priority)}`}>
                                {dec.priority}
                              </span>
                              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadgeClass(dec.status)}`}>
                                {dec.status}
                              </span>
                            </div>
                          </div>
                          <p className="font-display text-sm font-bold text-white">{dec.title}</p>
                          <p className="mt-1 text-[11px] text-[#929CB3]">
                            KPI: {dec.relatedKpi} &bull; {dec.department} &bull; {dec.decisionDate}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Decision Record Detail Panel */}
                  <div className="lg:col-span-6 rounded-2xl border border-[#655BFA]/40 bg-[#141B34] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-xs font-bold text-[#C4BAFF]">
                        {selectedDecision.id} &bull; DECISION RECORD
                      </span>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadgeClass(selectedDecision.status)}`}>
                        {selectedDecision.status}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-white">{selectedDecision.title}</h4>
                    <p className="text-xs text-[#C7D0E6] leading-relaxed">{selectedDecision.summary}</p>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-xl bg-[#0B1020] p-3 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Related KPI</p>
                        <p className="font-semibold text-white mt-0.5">{selectedDecision.relatedKpi}</p>
                      </div>
                      <div className="rounded-xl bg-[#0B1020] p-3 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Decision Owner</p>
                        <p className="font-semibold text-white mt-0.5">{selectedDecision.owner}</p>
                      </div>
                      <div className="rounded-xl bg-[#0B1020] p-3 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Department</p>
                        <p className="font-semibold text-white mt-0.5">{selectedDecision.department}</p>
                      </div>
                      <div className="rounded-xl bg-[#0B1020] p-3 border border-white/8">
                        <p className="text-[10px] text-[#929CB3]">Decision Date</p>
                        <p className="font-mono-num font-semibold text-[#35C6DE] mt-0.5">{selectedDecision.decisionDate}</p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#0B1020] p-3.5 border border-white/8 space-y-1">
                      <p className="text-[10px] uppercase tracking-wider text-[#9A86F8]">Linked Analytical Observation</p>
                      <p className="text-xs text-[#D6DDF0]">{selectedDecision.relatedObservation}</p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#929CB3]">Follow-up Execution Progress</span>
                        <span className="font-mono-num font-semibold text-[#35C6DE]">{selectedDecision.progressPct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE]"
                          style={{ width: `${selectedDecision.progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW: ACTION PLANS */}
              {activeTab === 'Action Plans' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {(['All', 'In Progress', 'Planned', 'Completed', 'At Risk'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setActionFilter(st)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                            actionFilter === st
                              ? 'bg-[#655BFA] text-white'
                              : 'bg-[#141B34] text-[#929CB3] border border-white/10 hover:text-white'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                    <span className="text-[11px] text-[#929CB3]">
                      Click a status badge to test interactive progress updates
                    </span>
                  </div>

                  <div className="space-y-3">
                    {filteredActions.map((act) => (
                      <div
                        key={act.id}
                        className="rounded-2xl border border-white/10 bg-[#141B34]/90 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 text-[10px] font-mono-num text-[#9A86F8]">
                            <span>{act.id}</span>
                            <span>&bull;</span>
                            <span className="truncate text-[#929CB3]">{act.relatedDecision}</span>
                          </div>
                          <p className="font-display text-sm font-bold text-white">{act.title}</p>
                          <p className="text-xs text-[#929CB3]">
                            Assignee: <span className="text-[#D6DDF0]">{act.assignedPerson}</span> &bull;{' '}
                            {act.department} &bull; Due{' '}
                            <span className="font-mono-num text-[#35C6DE]">{act.deadline}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <div className="w-28 space-y-1">
                            <div className="flex justify-between text-[10px]">
                              <span className="text-[#929CB3]">Progress</span>
                              <span className="font-mono-num text-white">{act.progress}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#655BFA] to-[#35C6DE] transition-all"
                                style={{ width: `${act.progress}%` }}
                              />
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => cycleActionStatus(act.id)}
                            title="Click to cycle action status"
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold cursor-pointer transition-transform active:scale-95 ${statusBadgeClass(
                              act.status
                            )}`}
                          >
                            {act.status === 'Completed' && <CheckCircle2 className="h-3 w-3" />}
                            {act.status === 'In Progress' && <Clock className="h-3 w-3" />}
                            {act.status === 'At Risk' && <AlertTriangle className="h-3 w-3" />}
                            {act.status}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* VIEW: REPORTS */}
              {activeTab === 'Reports' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: 'Executive KPI Performance Summary', period, items: '48 KPIs • 6 Departments' },
                    { title: 'Quarterly Department Comparison Report', period, items: 'Finance, Sales, Ops, Success, Marketing' },
                    { title: 'Management Decision History Log', period, items: '14 Documented Decisions + Evidence Links' },
                    { title: 'Follow-up Action Accountability Report', period, items: 'Active Deadlines & Completion Tracking' },
                  ].map((rep) => (
                    <div key={rep.title} className="rounded-2xl border border-white/10 bg-[#141B34] p-5 flex flex-col justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono-num uppercase text-[#35C6DE]">{rep.period}</span>
                        <h4 className="mt-1 font-display text-base font-bold text-white">{rep.title}</h4>
                        <p className="mt-1 text-xs text-[#929CB3]">{rep.items}</p>
                      </div>
                      <a
                        href="#reporting"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4BAFF] hover:text-white"
                      >
                        Preview &amp; Export in Reporting Section →
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* VIEW: SETTINGS */}
              {activeTab === 'Settings' && (
                <div className="rounded-2xl border border-white/10 bg-[#141B34] p-5 space-y-4 max-w-2xl">
                  <h4 className="font-display text-base font-bold text-white">Workspace Scope &amp; Configuration</h4>
                  <p className="text-xs text-[#B5C0D8] leading-relaxed">
                    Nerqiva workspaces are organized around structured datasets (manual entry and file uploads),
                    custom KPI definitions, department-level scorecards, analyst-authored observations, and linked
                    management decision records.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-[#0B1020] p-3.5 border border-white/8">
                      <p className="text-[#929CB3]">Data Ingestion Scope</p>
                      <p className="font-semibold text-white mt-1">Manual Entry &amp; Structured Uploads</p>
                    </div>
                    <div className="rounded-xl bg-[#0B1020] p-3.5 border border-white/8">
                      <p className="text-[#929CB3]">Decision Governance</p>
                      <p className="font-semibold text-white mt-1">Human-Authored &amp; Evidence-Linked</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
