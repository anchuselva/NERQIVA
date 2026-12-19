export type Department =
  | 'All Departments'
  | 'Executive'
  | 'Finance'
  | 'Sales'
  | 'Operations'
  | 'Marketing'
  | 'Customer Success';

export type ReportingPeriod = 'Q4 2026' | 'Q3 2026' | 'Q2 2026' | 'FY 2026';

export interface DatasetRecord {
  id: string;
  name: string;
  category: string;
  department: Exclude<Department, 'All Departments'>;
  records: number;
  reportingPeriod: ReportingPeriod;
  lastUpdated: string;
  status: 'Verified' | 'In Review' | 'Updated';
  sourceType: 'Manual Entry' | 'CSV Upload' | 'Structured Sheet';
  summary: string;
}

export interface KpiRecord {
  id: string;
  name: string;
  category: 'Financial' | 'Customer' | 'Commercial' | 'Operational';
  currentValue: string;
  targetValue: string;
  numericCurrent: number;
  numericTarget: number;
  performancePct: number;
  department: Exclude<Department, 'All Departments'>;
  reportingPeriod: ReportingPeriod;
  status: 'On Track' | 'Watch' | 'Below Target' | 'Exceeded';
  trend: number[];
  definition: string;
  owner: string;
  periodDelta: string;
}

export interface ObservationRecord {
  id: string;
  title: string;
  relatedKpi: string;
  relatedKpiId: string;
  department: Exclude<Department, 'All Departments'>;
  reportingPeriod: ReportingPeriod;
  summary: string;
  createdDate: string;
  relatedDataset: string;
  author: string;
  impactLevel: 'High' | 'Medium' | 'Informational';
}

export interface DecisionRecord {
  id: string;
  title: string;
  relatedObservation: string;
  relatedObservationId: string;
  relatedKpi: string;
  department: Exclude<Department, 'All Departments'>;
  owner: string;
  priority: 'High' | 'Medium' | 'Critical';
  decisionDate: string;
  status: 'Approved' | 'In Progress' | 'Under Review' | 'Completed';
  summary: string;
  followUpAction: string;
  progressPct: number;
}

export interface ActionPlanRecord {
  id: string;
  title: string;
  relatedDecision: string;
  relatedDecisionId: string;
  assignedPerson: string;
  department: Exclude<Department, 'All Departments'>;
  deadline: string;
  progress: number;
  status: 'In Progress' | 'Planned' | 'Completed' | 'At Risk';
}

export interface MonthlyPerformancePoint {
  month: string;
  revenue: number; // in $K
  expenses: number; // in $K
  profit: number; // in $K
}

export const DEPARTMENTS: Department[] = [
  'All Departments',
  'Executive',
  'Finance',
  'Sales',
  'Operations',
  'Marketing',
  'Customer Success',
];

export const REPORTING_PERIODS: ReportingPeriod[] = [
  'Q4 2026',
  'Q3 2026',
  'Q2 2026',
  'FY 2026',
];

export const PERIOD_MULTIPLIERS: Record<ReportingPeriod, number> = {
  'Q4 2026': 1,
  'Q3 2026': 0.92,
  'Q2 2026': 0.86,
  'FY 2026': 3.75,
};

export const MONTHLY_PERFORMANCE: MonthlyPerformancePoint[] = [
  { month: 'Jul', revenue: 350, expenses: 132, profit: 218 },
  { month: 'Aug', revenue: 378, expenses: 138, profit: 240 },
  { month: 'Sep', revenue: 392, expenses: 141, profit: 251 },
  { month: 'Oct', revenue: 412, expenses: 146, profit: 266 },
  { month: 'Nov', revenue: 424, expenses: 149, profit: 275 },
  { month: 'Dec', revenue: 444, expenses: 154, profit: 290 },
];

export const DEPARTMENT_PERFORMANCE = [
  { department: 'Sales', score: 91, revenueShare: 38, kpiCount: 11, color: '#655BFA' },
  { department: 'Finance', score: 96, revenueShare: 22, kpiCount: 9, color: '#3978F6' },
  { department: 'Operations', score: 88, revenueShare: 18, kpiCount: 10, color: '#35C6DE' },
  { department: 'Customer Success', score: 84, revenueShare: 12, kpiCount: 9, color: '#9A86F8' },
  { department: 'Marketing', score: 86, revenueShare: 10, kpiCount: 9, color: '#5E8BFF' },
];

export const SAMPLE_DATASETS: DatasetRecord[] = [
  {
    id: 'DS-01',
    name: 'Financial Performance',
    category: 'Financial Metrics',
    department: 'Finance',
    records: 1420,
    reportingPeriod: 'Q4 2026',
    lastUpdated: '2026-12-14',
    status: 'Verified',
    sourceType: 'CSV Upload',
    summary: 'Consolidated quarterly revenue, operating expenses, gross margin, and cost-center breakdowns.',
  },
  {
    id: 'DS-02',
    name: 'Sales Performance',
    category: 'Commercial Pipeline',
    department: 'Sales',
    records: 2185,
    reportingPeriod: 'Q4 2026',
    lastUpdated: '2026-12-15',
    status: 'Updated',
    sourceType: 'Structured Sheet',
    summary: 'Regional deal conversion rates, average contract value, and cycle length records by segment.',
  },
  {
    id: 'DS-03',
    name: 'Customer Metrics',
    category: 'Retention & Account Health',
    department: 'Customer Success',
    records: 980,
    reportingPeriod: 'Q4 2026',
    lastUpdated: '2026-12-12',
    status: 'In Review',
    sourceType: 'CSV Upload',
    summary: 'Account renewal cohorts, quarterly retention indicators, and structured service review scores.',
  },
  {
    id: 'DS-04',
    name: 'Operational Records',
    category: 'Operational Efficiency',
    department: 'Operations',
    records: 1760,
    reportingPeriod: 'Q4 2026',
    lastUpdated: '2026-12-11',
    status: 'Verified',
    sourceType: 'Manual Entry',
    summary: 'Fulfillment throughput, SLA adherence, utilization ratios, and process turnaround metrics.',
  },
  {
    id: 'DS-05',
    name: 'Marketing Performance',
    category: 'Demand & Acquisition',
    department: 'Marketing',
    records: 1140,
    reportingPeriod: 'Q3 2026',
    lastUpdated: '2026-12-10',
    status: 'Verified',
    sourceType: 'CSV Upload',
    summary: 'Qualified lead volume, channel efficiency benchmarks, and campaign cost-per-opportunity logs.',
  },
  {
    id: 'DS-06',
    name: 'Departmental KPIs',
    category: 'Executive Scorecard',
    department: 'Executive',
    records: 640,
    reportingPeriod: 'FY 2026',
    lastUpdated: '2026-12-16',
    status: 'Verified',
    sourceType: 'Structured Sheet',
    summary: 'Cross-functional quarterly target definitions, actuals, variance notes, and department scorecards.',
  },
];

export const SAMPLE_KPIS: KpiRecord[] = [
  {
    id: 'KPI-01',
    name: 'Revenue Growth',
    category: 'Financial',
    currentValue: '16.4%',
    targetValue: '15.0%',
    numericCurrent: 16.4,
    numericTarget: 15.0,
    performancePct: 109,
    department: 'Finance',
    reportingPeriod: 'Q4 2026',
    status: 'Exceeded',
    trend: [11.2, 12.6, 13.8, 14.5, 15.3, 16.4],
    definition: 'Percentage increase in recognized quarterly revenue compared against the prior reporting period.',
    owner: 'Finance Planning Lead',
    periodDelta: '+1.8% vs Q3',
  },
  {
    id: 'KPI-02',
    name: 'Customer Retention',
    category: 'Customer',
    currentValue: '88.5%',
    targetValue: '92.0%',
    numericCurrent: 88.5,
    numericTarget: 92.0,
    performancePct: 96,
    department: 'Customer Success',
    reportingPeriod: 'Q4 2026',
    status: 'Watch',
    trend: [92.1, 91.6, 90.8, 89.9, 89.1, 88.5],
    definition: 'Share of active enterprise accounts renewing contracts within the current reporting window.',
    owner: 'Head of Customer Success',
    periodDelta: '-1.4% vs Q3',
  },
  {
    id: 'KPI-03',
    name: 'Sales Conversion',
    category: 'Commercial',
    currentValue: '21.8%',
    targetValue: '26.0%',
    numericCurrent: 21.8,
    numericTarget: 26.0,
    performancePct: 84,
    department: 'Sales',
    reportingPeriod: 'Q4 2026',
    status: 'Below Target',
    trend: [25.4, 24.9, 24.1, 23.2, 22.5, 21.8],
    definition: 'Ratio of qualified enterprise opportunities closed-won within the reporting period.',
    owner: 'VP of Commercial Sales',
    periodDelta: '-2.3% vs Q3',
  },
  {
    id: 'KPI-04',
    name: 'Operational Efficiency',
    category: 'Operational',
    currentValue: '91.2%',
    targetValue: '90.0%',
    numericCurrent: 91.2,
    numericTarget: 90.0,
    performancePct: 101,
    department: 'Operations',
    reportingPeriod: 'Q4 2026',
    status: 'On Track',
    trend: [86.5, 87.9, 88.4, 89.6, 90.4, 91.2],
    definition: 'Composite measure of on-time delivery, SLA compliance, and planned resource utilization.',
    owner: 'Operations Director',
    periodDelta: '+1.6% vs Q3',
  },
  {
    id: 'KPI-05',
    name: 'Expense Control',
    category: 'Financial',
    currentValue: '94.6%',
    targetValue: '95.0%',
    numericCurrent: 94.6,
    numericTarget: 95.0,
    performancePct: 99,
    department: 'Finance',
    reportingPeriod: 'Q4 2026',
    status: 'On Track',
    trend: [91.8, 92.4, 93.1, 93.8, 94.2, 94.6],
    definition: 'Adherence of actual departmental operating expenditure to approved quarterly budget allocations.',
    owner: 'Controller Office',
    periodDelta: '+0.8% vs Q3',
  },
  {
    id: 'KPI-06',
    name: 'Customer Satisfaction',
    category: 'Customer',
    currentValue: '4.6 / 5',
    targetValue: '4.5 / 5',
    numericCurrent: 4.6,
    numericTarget: 4.5,
    performancePct: 102,
    department: 'Customer Success',
    reportingPeriod: 'Q4 2026',
    status: 'Exceeded',
    trend: [4.3, 4.35, 4.4, 4.45, 4.55, 4.6],
    definition: 'Weighted average score from post-onboarding and quarterly executive business review surveys.',
    owner: 'Client Experience Manager',
    periodDelta: '+0.15 vs Q3',
  },
];

export const SAMPLE_OBSERVATIONS: ObservationRecord[] = [
  {
    id: 'OBS-301',
    title: 'Sales conversion decreased compared with the previous reporting period.',
    relatedKpi: 'Sales Conversion',
    relatedKpiId: 'KPI-03',
    department: 'Sales',
    reportingPeriod: 'Q4 2026',
    summary:
      'Review of the Q4 Sales Performance dataset shows conversion fell from 24.1% to 21.8%, primarily concentrated in mid-market proposals requiring extended technical review.',
    createdDate: '2026-12-08',
    relatedDataset: 'Sales Performance',
    author: 'Commercial Analytics Team',
    impactLevel: 'High',
  },
  {
    id: 'OBS-302',
    title: 'Mid-tier renewal cohort shows gradual retention softness over three periods.',
    relatedKpi: 'Customer Retention',
    relatedKpiId: 'KPI-02',
    department: 'Customer Success',
    reportingPeriod: 'Q4 2026',
    summary:
      'Customer retention declined 1.4 percentage points from Q3. Documented account notes indicate delayed quarterly business reviews for accounts between 50 and 150 seats.',
    createdDate: '2026-12-10',
    relatedDataset: 'Customer Metrics',
    author: 'Customer Operations Analyst',
    impactLevel: 'High',
  },
  {
    id: 'OBS-303',
    title: 'Operational throughput exceeded target following workflow standardization.',
    relatedKpi: 'Operational Efficiency',
    relatedKpiId: 'KPI-04',
    department: 'Operations',
    reportingPeriod: 'Q4 2026',
    summary:
      'Standardizing weekly capacity reviews in Q3 contributed to a 1.6-point efficiency gain in Q4 while holding unit processing costs steady.',
    createdDate: '2026-12-11',
    relatedDataset: 'Operational Records',
    author: 'Operations Excellence Lead',
    impactLevel: 'Medium',
  },
  {
    id: 'OBS-304',
    title: 'Operating expense variance stayed within 0.4% of quarterly budget.',
    relatedKpi: 'Expense Control',
    relatedKpiId: 'KPI-05',
    department: 'Finance',
    reportingPeriod: 'Q4 2026',
    summary:
      'Departmental spend tracking across Finance and Operations remained disciplined, supporting a $1.54M illustrative net profit position for the period.',
    createdDate: '2026-12-14',
    relatedDataset: 'Financial Performance',
    author: 'FP&A Team',
    impactLevel: 'Informational',
  },
];

export const SAMPLE_DECISIONS: DecisionRecord[] = [
  {
    id: 'DEC-1024',
    title: 'Review Customer Retention Strategy',
    relatedObservation: 'Mid-tier renewal cohort shows gradual retention softness over three periods.',
    relatedObservationId: 'OBS-302',
    relatedKpi: 'Customer Retention',
    department: 'Customer Success',
    owner: 'Director of Customer Success',
    priority: 'Critical',
    decisionDate: '2026-12-11',
    status: 'In Progress',
    summary:
      'Establish structured 90-day pre-renewal executive reviews for mid-tier accounts and align onboarding milestones with quarterly retention KPI targets.',
    followUpAction: 'Launch Q1 Account Health & Renewal Review Cadence across all mid-tier cohorts.',
    progressPct: 68,
  },
  {
    id: 'DEC-1025',
    title: 'Restructure Mid-Market Proposal & Qualification Stage',
    relatedObservation: 'Sales conversion decreased compared with the previous reporting period.',
    relatedObservationId: 'OBS-301',
    relatedKpi: 'Sales Conversion',
    department: 'Sales',
    owner: 'VP of Commercial Sales',
    priority: 'High',
    decisionDate: '2026-12-12',
    status: 'Approved',
    summary:
      'Introduce an earlier technical discovery checklist and standardized ROI summary sheet prior to proposal delivery to reduce late-stage stalls.',
    followUpAction: 'Publish updated qualification criteria and conduct regional sales review sessions.',
    progressPct: 45,
  },
  {
    id: 'DEC-1026',
    title: 'Replicate Standardized Capacity Review Across Regional Units',
    relatedObservation: 'Operational throughput exceeded target following workflow standardization.',
    relatedObservationId: 'OBS-303',
    relatedKpi: 'Operational Efficiency',
    department: 'Operations',
    owner: 'Operations Director',
    priority: 'Medium',
    decisionDate: '2026-12-13',
    status: 'Completed',
    summary:
      'Adopt the Q3/Q4 capacity review template across all remaining operational centers for the upcoming fiscal year.',
    followUpAction: 'Distribute operational scorecard template and confirm Q1 baseline targets.',
    progressPct: 100,
  },
  {
    id: 'DEC-1027',
    title: 'Maintain Quarterly Cost-Center Variance Thresholds for FY 2027',
    relatedObservation: 'Operating expense variance stayed within 0.4% of quarterly budget.',
    relatedObservationId: 'OBS-304',
    relatedKpi: 'Expense Control',
    department: 'Finance',
    owner: 'Finance Planning Lead',
    priority: 'Medium',
    decisionDate: '2026-12-15',
    status: 'Under Review',
    summary:
      'Retain the current 95% budget adherence benchmark while adding departmental commentary requirements for variances exceeding 3%.',
    followUpAction: 'Finalize FY 2027 variance reporting guidelines with department heads.',
    progressPct: 30,
  },
];

export const SAMPLE_ACTIONS: ActionPlanRecord[] = [
  {
    id: 'ACT-401',
    title: 'Schedule 90-day executive renewal reviews for mid-tier accounts',
    relatedDecision: 'DEC-1024 – Review Customer Retention Strategy',
    relatedDecisionId: 'DEC-1024',
    assignedPerson: 'Account Management Lead',
    department: 'Customer Success',
    deadline: '2027-01-15',
    progress: 72,
    status: 'In Progress',
  },
  {
    id: 'ACT-402',
    title: 'Roll out standardized technical discovery checklist for sales reps',
    relatedDecision: 'DEC-1025 – Restructure Mid-Market Proposal & Qualification Stage',
    relatedDecisionId: 'DEC-1025',
    assignedPerson: 'Sales Enablement Manager',
    department: 'Sales',
    deadline: '2027-01-10',
    progress: 50,
    status: 'In Progress',
  },
  {
    id: 'ACT-403',
    title: 'Audit stalled Q4 proposals to categorize root conversion blockers',
    relatedDecision: 'DEC-1025 – Restructure Mid-Market Proposal & Qualification Stage',
    relatedDecisionId: 'DEC-1025',
    assignedPerson: 'Revenue Operations Analyst',
    department: 'Sales',
    deadline: '2026-12-28',
    progress: 35,
    status: 'At Risk',
  },
  {
    id: 'ACT-404',
    title: 'Publish standardized capacity review playbook to regional teams',
    relatedDecision: 'DEC-1026 – Replicate Standardized Capacity Review Across Regional Units',
    relatedDecisionId: 'DEC-1026',
    assignedPerson: 'Operations Systems Coordinator',
    department: 'Operations',
    deadline: '2026-12-20',
    progress: 100,
    status: 'Completed',
  },
  {
    id: 'ACT-405',
    title: 'Circulate FY 2027 departmental variance reporting guidelines',
    relatedDecision: 'DEC-1027 – Maintain Quarterly Cost-Center Variance Thresholds for FY 2027',
    relatedDecisionId: 'DEC-1027',
    assignedPerson: 'Senior Financial Analyst',
    department: 'Finance',
    deadline: '2027-01-22',
    progress: 20,
    status: 'Planned',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is Nerqiva?',
    answer:
      'Nerqiva is a centralized Decision Intelligence and Business Analytics platform designed to help organizations organize business metrics, maintain structured datasets, monitor KPIs, document analytical observations, record management decisions, and track follow-up actions in one unified workspace.',
  },
  {
    question: 'What is decision intelligence?',
    answer:
      'Decision intelligence connects business performance measurement with structured management decision-making. Instead of leaving analysis in disconnected spreadsheets, it links metrics, KPIs, observations, decisions, and follow-up actions so leadership can review why a decision was made and track its progress over time.',
  },
  {
    question: 'How does Nerqiva organize business metrics?',
    answer:
      'Business metrics are organized by category, department, data source reference, and reporting period. Teams can enter structured metrics manually or upload prepared datasets, keeping historical performance records consistent and easy to audit.',
  },
  {
    question: 'Can I configure custom KPIs?',
    answer:
      'Yes. Organizations can define custom KPIs with clear definitions, categories, target values, actual values, reporting periods, and performance status indicators so every department measures progress against consistent standards.',
  },
  {
    question: 'Can I compare different reporting periods?',
    answer:
      'Yes. Nerqiva structures metrics and KPI records by reporting period, allowing analysts and managers to compare quarterly or annual performance, inspect historical trends, and document period-over-period variations.',
  },
  {
    question: 'Can different departments maintain their own KPIs?',
    answer:
      'Yes. KPIs, datasets, observations, decisions, and follow-up actions can be organized at the department level—such as Finance, Sales, Operations, Marketing, or Customer Success—while still rolling up into executive scorecards.',
  },
  {
    question: 'Can I document analytical observations?',
    answer:
      'Yes. Analysts and managers can record structured analytical observations linked directly to specific KPIs, datasets, departments, and reporting periods. Observations are authored and reviewed by your team rather than generated autonomously.',
  },
  {
    question: 'Can decisions be linked to business metrics?',
    answer:
      'Yes. Every management decision record can reference its supporting KPIs and analytical observations, preserving clear traceability between performance evidence and leadership choices.',
  },
  {
    question: 'Can I track follow-up actions?',
    answer:
      'Yes. Each documented decision can include assigned follow-up actions with responsible owners, departments, target deadlines, progress percentages, and completion status tracking.',
  },
  {
    question: 'Can I maintain decision histories?',
    answer:
      'Yes. Nerqiva maintains a chronological history of management decisions, supporting observations, and follow-up outcomes so leadership teams retain institutional context across reporting cycles.',
  },
  {
    question: 'Does Nerqiva support dataset uploads?',
    answer:
      'Yes. The initial platform scope supports structured manual data entry as well as uploading organized business datasets to maintain centralized performance records. Automated enterprise data connectors and autonomous AI execution are not part of the initial scope.',
  },
  {
    question: 'What subscription plans are available?',
    answer:
      'Nerqiva is structured around three tiers—Starter for small teams, Professional for growing multi-department organizations, and Enterprise for larger organizations needing expanded governance and custom onboarding. Final commercial pricing is confirmed during consultation.',
  },
];
