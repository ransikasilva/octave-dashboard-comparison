export const metricsData = {
  totalUseCases: { value: 48, change: 12, trend: 'up' },
  activeProjects: { value: 23, change: 8, trend: 'up' },
  dataSources: { value: 156, change: 5, trend: 'up' },
  teamMembers: { value: 89, change: 3, trend: 'up' },
};

export const revenueData = [
  { month: 'Jan', revenue: 45 },
  { month: 'Feb', revenue: 52 },
  { month: 'Mar', revenue: 48 },
  { month: 'Apr', revenue: 61 },
  { month: 'May', revenue: 58 },
  { month: 'Jun', revenue: 73 },
];

export const industryData = [
  { vertical: 'Retail', count: 15 },
  { vertical: 'FMCG', count: 12 },
  { vertical: 'Leisure', count: 8 },
  { vertical: 'Insurance', count: 6 },
  { vertical: 'Manufacturing', count: 4 },
  { vertical: 'Logistics', count: 2 },
  { vertical: 'IT', count: 1 },
];

export const performanceData = [
  { name: 'Excellent (>90%)', value: 40 },
  { name: 'Good (75-90%)', value: 35 },
  { name: 'Fair (60-75%)', value: 20 },
  { name: 'Needs Improvement', value: 5 },
];

export interface UseCase {
  id: number;
  name: string;
  vertical: string;
  status: 'Deployed' | 'In Progress' | 'Planning';
  impact: 'High' | 'Medium' | 'Low';
  lastUpdated: string;
}

export const useCasesData: UseCase[] = [
  {
    id: 1,
    name: 'Store Ops Levers',
    vertical: 'Retail',
    status: 'Deployed',
    impact: 'High',
    lastUpdated: '2 days ago',
  },
  {
    id: 2,
    name: 'Lapse Prevention',
    vertical: 'Insurance',
    status: 'Deployed',
    impact: 'High',
    lastUpdated: '3 days ago',
  },
  {
    id: 3,
    name: 'Demand Forecasting',
    vertical: 'FMCG',
    status: 'In Progress',
    impact: 'High',
    lastUpdated: '1 week ago',
  },
  {
    id: 4,
    name: 'Customer Churn Prediction',
    vertical: 'Retail',
    status: 'Deployed',
    impact: 'Medium',
    lastUpdated: '5 days ago',
  },
  {
    id: 5,
    name: 'Price Optimization',
    vertical: 'Retail',
    status: 'Planning',
    impact: 'Medium',
    lastUpdated: '1 week ago',
  },
  {
    id: 6,
    name: 'Inventory Management',
    vertical: 'Retail',
    status: 'In Progress',
    impact: 'High',
    lastUpdated: '3 days ago',
  },
  {
    id: 7,
    name: 'Fraud Detection',
    vertical: 'Insurance',
    status: 'Planning',
    impact: 'High',
    lastUpdated: '2 weeks ago',
  },
  {
    id: 8,
    name: 'Guest Experience Analytics',
    vertical: 'Leisure',
    status: 'Deployed',
    impact: 'Medium',
    lastUpdated: '4 days ago',
  },
  {
    id: 9,
    name: 'Route Optimization',
    vertical: 'Logistics',
    status: 'In Progress',
    impact: 'Medium',
    lastUpdated: '1 week ago',
  },
  {
    id: 10,
    name: 'Quality Control',
    vertical: 'Manufacturing',
    status: 'Planning',
    impact: 'Low',
    lastUpdated: '2 weeks ago',
  },
];

export const recentActivities = [
  {
    id: 1,
    user: 'John Doe',
    action: 'deployed Store Ops Levers model',
    timestamp: '2 hours ago',
  },
  {
    id: 2,
    user: 'Sarah Silva',
    action: 'updated Demand Forecasting dataset',
    timestamp: '5 hours ago',
  },
  {
    id: 3,
    user: 'Team',
    action: 'meeting scheduled for tomorrow',
    timestamp: '1 day ago',
  },
  {
    id: 4,
    user: 'System',
    action: 'New data source integrated: SAP',
    timestamp: '2 days ago',
  },
  {
    id: 5,
    user: 'System',
    action: 'Monthly report generated',
    timestamp: '3 days ago',
  },
];
