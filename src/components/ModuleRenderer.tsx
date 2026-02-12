import { StatCard } from './modules/StatCard';
import { LineChart } from './modules/LineChart';
import { BarChart } from './modules/BarChart';
import { PieChart } from './modules/PieChart';
import { RadarChart } from './modules/RadarChart';
import { GaugeChart } from './modules/GaugeChart';
import { LogList } from './modules/LogList';
import { InfoList } from './modules/InfoList';
import { StatusIndicator } from './modules/StatusIndicator';
import { ProgressBar } from './modules/ProgressBar';
import { DataTable } from './modules/DataTable';
import { TextCard } from './modules/TextCard';
import type { Module, ModuleType } from '@/types';

const moduleComponents: Record<ModuleType, React.ComponentType<{ module: any }>> = {
  stat: StatCard,
  lineChart: LineChart,
  barChart: BarChart,
  pieChart: PieChart,
  radarChart: RadarChart,
  gauge: GaugeChart,
  logList: LogList,
  infoList: InfoList,
  status: StatusIndicator,
  progress: ProgressBar,
  table: DataTable,
  text: TextCard,
};

interface ModuleRendererProps {
  module: Module;
  index: number;
}

export function ModuleRenderer({ module, index }: ModuleRendererProps) {
  const Component = moduleComponents[module.type];
  
  if (!Component) {
    console.warn(`Unknown module type: ${module.type}`);
    return null;
  }

  // Calculate grid span based on module type and explicit span
  const getDefaultSpan = (type: ModuleType): number => {
    switch (type) {
      case 'stat':
        return 3;
      case 'lineChart':
      case 'barChart':
        return 6;
      case 'pieChart':
      case 'radarChart':
      case 'gauge':
        return 4;
      case 'logList':
      case 'table':
        return 6;
      case 'infoList':
      case 'status':
      case 'progress':
        return 4;
      case 'text':
        return 4;
      default:
        return 4;
    }
  };

  const span = module.span || getDefaultSpan(module.type);
  
  // Responsive grid classes
  const getGridClasses = (span: number): string => {
    // Map span to responsive grid classes
    const colClasses: Record<number, string> = {
      1: 'col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-1',
      2: 'col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2',
      3: 'col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3',
      4: 'col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4',
      5: 'col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-5',
      6: 'col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6',
      7: 'col-span-12 sm:col-span-12 md:col-span-7 lg:col-span-7',
      8: 'col-span-12 sm:col-span-12 md:col-span-8 lg:col-span-8',
      9: 'col-span-12 sm:col-span-12 md:col-span-9 lg:col-span-9',
      10: 'col-span-12 sm:col-span-12 md:col-span-10 lg:col-span-10',
      11: 'col-span-12 sm:col-span-12 md:col-span-11 lg:col-span-11',
      12: 'col-span-12',
    };
    return colClasses[span] || 'col-span-12 sm:col-span-6 lg:col-span-4';
  };

  return (
    <div 
      className={`${getGridClasses(span)} animate-slide-in`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Component module={module} />
    </div>
  );
}
