// Mock data for the dashboard

export interface OverviewDataPoint {
  date: string;
  value2016: number;
  value2017: number;
}

export interface DeviceData {
  type: string;
  percentage: number;
  users: number;
  color: string;
}

export interface DemographicData {
  ageRange: string;
  percentage: number;
  count: number;
}

export interface LocationData {
  country: string;
  flag: string;
  users: number;
  sessions: number;
  bounceRate: number;
  avgDuration: string;
}

export interface EventData {
  id: number;
  name: string;
  count: number;
  trend: string;
  category: string;
  lastTriggered: string;
}

export interface ConversionFunnelData {
  stage: string;
  count: number;
  percentage: number;
  dropOff?: number;
}

// Overview Chart Data - Extended
export const overviewData = {
  day: Array.from({ length: 24 }, (_, i) => ({
    date: `${i}:00`,
    value2016: Math.floor(Math.random() * 300) + 100,
    value2017: Math.floor(Math.random() * 300) + 100,
  })),
  week: [
    { date: 'Jan 1', value2016: 300, value2017: 120 },
    { date: 'Jan 7', value2016: 450, value2017: 220 },
    { date: 'Jan 14', value2016: 350, value2017: 260 },
    { date: 'Jan 21', value2016: 470, value2017: 140 },
    { date: 'Jan 28', value2016: 680, value2017: 520 },
    { date: 'Feb 4', value2016: 280, value2017: 640 },
    { date: 'Feb 11', value2016: 160, value2017: 480 },
    { date: 'Feb 18', value2016: 280, value2017: 620 },
    { date: 'Feb 25', value2016: 720, value2017: 380 },
  ],
  month: [
    { date: 'Week 1', value2016: 3500, value2017: 2800 },
    { date: 'Week 2', value2016: 4200, value2017: 3500 },
    { date: 'Week 3', value2016: 3800, value2017: 4100 },
    { date: 'Week 4', value2016: 5200, value2017: 4800 },
  ],
  year: [
    { date: 'Jan', value2016: 12000, value2017: 10500 },
    { date: 'Feb', value2016: 15000, value2017: 13500 },
    { date: 'Mar', value2016: 18000, value2017: 16000 },
    { date: 'Apr', value2016: 16500, value2017: 18500 },
    { date: 'May', value2016: 21000, value2017: 19500 },
    { date: 'Jun', value2016: 23000, value2017: 22000 },
    { date: 'Jul', value2016: 22500, value2017: 24000 },
    { date: 'Aug', value2016: 25000, value2017: 26500 },
    { date: 'Sep', value2016: 27000, value2017: 28000 },
    { date: 'Oct', value2016: 29000, value2017: 30500 },
    { date: 'Nov', value2016: 31000, value2017: 33000 },
    { date: 'Dec', value2016: 35000, value2017: 36500 },
  ],
};

// Device Statistics
export const deviceData: DeviceData[] = [
  { type: 'Desktop', percentage: 52.4, users: 4823, color: '#22d3ee' },
  { type: 'Mobile', percentage: 31.2, users: 2872, color: '#fb923c' },
  { type: 'Tablet', percentage: 16.4, users: 1509, color: '#c084fc' },
];

// Demographics Data
export const demographicsData: DemographicData[] = [
  { ageRange: '18-24', percentage: 12, count: 1104 },
  { ageRange: '25-34', percentage: 28, count: 2577 },
  { ageRange: '35-44', percentage: 24, count: 2209 },
  { ageRange: '45-54', percentage: 18, count: 1657 },
  { ageRange: '55-64', percentage: 12, count: 1104 },
  { ageRange: '65+', percentage: 6, count: 553 },
];

// Top Locations
export const locationData: LocationData[] = [
  {
    country: 'United States',
    flag: '🇺🇸',
    users: 4520,
    sessions: 8945,
    bounceRate: 42.5,
    avgDuration: '04:32',
  },
  {
    country: 'United Kingdom',
    flag: '🇬🇧',
    users: 2340,
    sessions: 4521,
    bounceRate: 38.2,
    avgDuration: '05:12',
  },
  {
    country: 'Canada',
    flag: '🇨🇦',
    users: 1234,
    sessions: 2456,
    bounceRate: 45.1,
    avgDuration: '03:58',
  },
  {
    country: 'Germany',
    flag: '🇩🇪',
    users: 890,
    sessions: 1678,
    bounceRate: 41.3,
    avgDuration: '04:15',
  },
  {
    country: 'France',
    flag: '🇫🇷',
    users: 756,
    sessions: 1423,
    bounceRate: 39.8,
    avgDuration: '04:45',
  },
  {
    country: 'Australia',
    flag: '🇦🇺',
    users: 645,
    sessions: 1289,
    bounceRate: 43.2,
    avgDuration: '04:20',
  },
  {
    country: 'Japan',
    flag: '🇯🇵',
    users: 534,
    sessions: 1045,
    bounceRate: 36.7,
    avgDuration: '05:30',
  },
  {
    country: 'India',
    flag: '🇮🇳',
    users: 487,
    sessions: 923,
    bounceRate: 48.5,
    avgDuration: '03:25',
  },
];

// Events Data
export const eventsData: EventData[] = [
  {
    id: 1,
    name: 'Page View',
    count: 125680,
    trend: '+15.3%',
    category: 'Navigation',
    lastTriggered: '2 min ago',
  },
  {
    id: 2,
    name: 'Button Click',
    count: 45230,
    trend: '+8.7%',
    category: 'Interaction',
    lastTriggered: '5 min ago',
  },
  {
    id: 3,
    name: 'Form Submission',
    count: 12450,
    trend: '+12.4%',
    category: 'Conversion',
    lastTriggered: '10 min ago',
  },
  {
    id: 4,
    name: 'Video Play',
    count: 8934,
    trend: '+20.1%',
    category: 'Engagement',
    lastTriggered: '15 min ago',
  },
  {
    id: 5,
    name: 'Add to Cart',
    count: 6721,
    trend: '+5.2%',
    category: 'Conversion',
    lastTriggered: '18 min ago',
  },
  {
    id: 6,
    name: 'Search',
    count: 15670,
    trend: '+9.8%',
    category: 'Navigation',
    lastTriggered: '22 min ago',
  },
  {
    id: 7,
    name: 'Download',
    count: 4532,
    trend: '+14.5%',
    category: 'Engagement',
    lastTriggered: '25 min ago',
  },
  {
    id: 8,
    name: 'Share',
    count: 2340,
    trend: '-3.2%',
    category: 'Social',
    lastTriggered: '30 min ago',
  },
  {
    id: 9,
    name: 'Comment',
    count: 3456,
    trend: '+7.9%',
    category: 'Engagement',
    lastTriggered: '35 min ago',
  },
  {
    id: 10,
    name: 'Checkout',
    count: 5234,
    trend: '+11.2%',
    category: 'Conversion',
    lastTriggered: '40 min ago',
  },
];

// Conversion Funnel Data
export const conversionFunnelData: ConversionFunnelData[] = [
  { stage: 'Page Visits', count: 125680, percentage: 100, dropOff: 0 },
  { stage: 'Product Views', count: 82692, percentage: 65.8, dropOff: 34.2 },
  { stage: 'Add to Cart', count: 37704, percentage: 30.0, dropOff: 54.4 },
  {
    stage: 'Checkout Initiated',
    count: 18852,
    percentage: 15.0,
    dropOff: 50.0,
  },
  { stage: 'Payment Info', count: 13140, percentage: 10.5, dropOff: 30.3 },
  { stage: 'Order Complete', count: 11855, percentage: 9.43, dropOff: 9.8 },
];

// Top Converting Pages
export const topConvertingPages = [
  {
    page: '/product/premium-plan',
    visits: 12340,
    conversions: 2284,
    rate: 18.5,
    revenue: 45680,
  },
  {
    page: '/product/starter-plan',
    visits: 23450,
    conversions: 3541,
    rate: 15.1,
    revenue: 35410,
  },
  {
    page: '/special-offer',
    visits: 8230,
    conversions: 1045,
    rate: 12.7,
    revenue: 20900,
  },
  {
    page: '/product/business-plan',
    visits: 5890,
    conversions: 648,
    rate: 11.0,
    revenue: 32400,
  },
  {
    page: '/product/enterprise',
    visits: 3420,
    conversions: 342,
    rate: 10.0,
    revenue: 68400,
  },
];

// Browser Usage
export const browserData = [
  { browser: 'Chrome', percentage: 65.2, users: 6001 },
  { browser: 'Safari', percentage: 20.4, users: 1878 },
  { browser: 'Firefox', percentage: 9.8, users: 902 },
  { browser: 'Edge', percentage: 3.2, users: 294 },
  { browser: 'Opera', percentage: 1.4, users: 129 },
];

// Traffic Sources
export const trafficSources = [
  {
    source: 'Organic Search',
    percentage: 45.2,
    visitors: 56876,
    color: '#22d3ee',
  },
  { source: 'Direct', percentage: 28.5, visitors: 35890, color: '#c084fc' },
  {
    source: 'Social Media',
    percentage: 15.3,
    visitors: 19267,
    color: '#fb923c',
  },
  { source: 'Referral', percentage: 8.1, visitors: 10199, color: '#f472b6' },
  { source: 'Email', percentage: 2.9, visitors: 3652, color: '#4ade80' },
];

// Real-time Active Pages
export const realtimePages = [
  { page: '/dashboard', users: 89, avgTime: '02:45' },
  { page: '/products', users: 67, avgTime: '03:12' },
  { page: '/checkout', users: 45, avgTime: '04:30' },
  { page: '/about', users: 32, avgTime: '01:45' },
  { page: '/contact', users: 28, avgTime: '02:15' },
  { page: '/blog', users: 21, avgTime: '05:20' },
  { page: '/pricing', users: 18, avgTime: '03:45' },
  { page: '/features', users: 15, avgTime: '02:50' },
];

// Language Distribution
export const languageData = [
  { language: 'English', percentage: 78.4, users: 7218 },
  { language: 'Spanish', percentage: 12.3, users: 1132 },
  { language: 'French', percentage: 5.6, users: 515 },
  { language: 'German', percentage: 2.8, users: 258 },
  { language: 'Other', percentage: 0.9, users: 83 },
];
