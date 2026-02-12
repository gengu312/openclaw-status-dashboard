// Module types
export type ModuleType = 
  | 'stat' 
  | 'lineChart' 
  | 'barChart' 
  | 'pieChart' 
  | 'radarChart' 
  | 'gauge'
  | 'logList' 
  | 'infoList' 
  | 'status' 
  | 'progress' 
  | 'table' 
  | 'text';

// Log level
export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

// Service status
export type ServiceStatus = 'online' | 'offline' | 'warning' | 'maintenance';

// Base module interface
export interface BaseModule {
  id: string;
  type: ModuleType;
  title: string;
  span?: number;
  refreshInterval?: number;
}

// Stat module
export interface StatModule extends BaseModule {
  type: 'stat';
  value: number | string;
  unit?: string;
  change?: number;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: string;
  status?: 'normal' | 'warning' | 'error';
  description?: string;
}

// Chart series data
export interface ChartSeries {
  name: string;
  data: number[];
  color?: string;
}

// Line chart module
export interface LineChartModule extends BaseModule {
  type: 'lineChart';
  xAxis: string[];
  series: ChartSeries[];
  showArea?: boolean;
  showLegend?: boolean;
  height?: number;
}

// Bar chart module
export interface BarChartModule extends BaseModule {
  type: 'barChart';
  xAxis: string[];
  series: ChartSeries[];
  stacked?: boolean;
  showLegend?: boolean;
  height?: number;
}

// Pie chart data item
export interface PieDataItem {
  name: string;
  value: number;
  color?: string;
}

// Pie chart module
export interface PieChartModule extends BaseModule {
  type: 'pieChart';
  data: PieDataItem[];
  showTotal?: boolean;
  donut?: boolean;
  height?: number;
}

// Radar indicator
export interface RadarIndicator {
  name: string;
  max: number;
}

// Radar chart module
export interface RadarChartModule extends BaseModule {
  type: 'radarChart';
  indicators: RadarIndicator[];
  series: {
    name: string;
    data: number[];
    color?: string;
  }[];
  height?: number;
}

// Gauge range
export interface GaugeRange {
  min: number;
  max: number;
  color: string;
}

// Gauge chart module
export interface GaugeChartModule extends BaseModule {
  type: 'gauge';
  value: number;
  min: number;
  max: number;
  unit?: string;
  ranges?: GaugeRange[];
  height?: number;
}

// Log entry
export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  source?: string;
}

// Log list module
export interface LogListModule extends BaseModule {
  type: 'logList';
  logs: LogEntry[];
  maxHeight?: string;
  autoScroll?: boolean;
  showSource?: boolean;
}

// Info list item
export interface InfoListItem {
  label: string;
  value: string;
  icon?: string;
  copyable?: boolean;
}

// Info list module
export interface InfoListModule extends BaseModule {
  type: 'infoList';
  items: InfoListItem[];
}

// Service status item
export interface ServiceStatusItem {
  name: string;
  status: ServiceStatus;
  description?: string;
}

// Status module
export interface StatusModule extends BaseModule {
  type: 'status';
  services: ServiceStatusItem[];
}

// Progress item
export interface ProgressItem {
  label: string;
  value: number;
  max: number;
  unit?: string;
}

// Progress module
export interface ProgressModule extends BaseModule {
  type: 'progress';
  items: ProgressItem[];
}

// Table column
export interface TableColumn {
  key: string;
  title: string;
  width?: number;
  sortable?: boolean;
}

// Table module
export interface TableModule extends BaseModule {
  type: 'table';
  columns: TableColumn[];
  data: Record<string, string | number>[];
  height?: number;
}

// Text module
export interface TextModule extends BaseModule {
  type: 'text';
  content: string;
  timestamp?: string;
  tags?: string[];
  markdown?: boolean;
}

// Union type for all modules
export type Module = 
  | StatModule 
  | LineChartModule 
  | BarChartModule 
  | PieChartModule 
  | RadarChartModule 
  | GaugeChartModule
  | LogListModule 
  | InfoListModule 
  | StatusModule 
  | ProgressModule 
  | TableModule 
  | TextModule;

// Dashboard layout
export interface DashboardLayout {
  columns: number;
  gap: string;
}

// Dashboard config
export interface DashboardConfig {
  title: string;
  description?: string;
  theme: 'light' | 'dark' | 'auto';
  refreshInterval?: number;
  layout: DashboardLayout;
  modules: Module[];
}

// Theme type
export type Theme = 'light' | 'dark';
