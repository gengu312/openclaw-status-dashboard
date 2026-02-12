import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, Activity, Cpu, HardDrive, MemoryStick, Network, Server, Clock, Database, Shield, Zap } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import type { StatModule } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  activity: Activity,
  cpu: Cpu,
  hardDrive: HardDrive,
  memory: MemoryStick,
  network: Network,
  server: Server,
  clock: Clock,
  database: Database,
  shield: Shield,
  zap: Zap,
  microchip: Cpu,
};

const statusColors = {
  normal: 'text-emerald-500',
  warning: 'text-amber-500',
  error: 'text-red-500',
};

const statusBgColors = {
  normal: 'bg-emerald-500/10',
  warning: 'bg-amber-500/10',
  error: 'bg-red-500/10',
};

export function StatCard({ module }: { module: StatModule }) {
  const { 
    title, 
    value, 
    unit = '', 
    change, 
    changeType = 'neutral',
    icon,
    status = 'normal',
    description 
  } = module;

  const numericValue = typeof value === 'number' ? value : parseFloat(value as string) || 0;
  const { value: animatedValue } = useCountUp(numericValue, { duration: 1000, decimals: 1 });

  const IconComponent = icon ? iconMap[icon] || Activity : Activity;
  
  const ChangeIcon = changeType === 'positive' ? TrendingUp : changeType === 'negative' ? TrendingDown : Minus;
  const changeColor = changeType === 'positive' ? 'text-emerald-500' : changeType === 'negative' ? 'text-red-500' : 'text-muted-foreground';

  return (
    <Card className="card-hover overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={`p-2 rounded-lg ${statusBgColors[status]}`}>
          <IconComponent className={`h-4 w-4 ${statusColors[status]}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl font-bold tracking-tight ${statusColors[status]}`}>
            {typeof value === 'number' ? animatedValue.toFixed(1) : value}
          </span>
          {unit && (
            <span className="text-sm text-muted-foreground">{unit}</span>
          )}
        </div>
        
        {change !== undefined && (
          <div className="flex items-center gap-1 mt-2">
            <ChangeIcon className={`h-3 w-3 ${changeColor}`} />
            <span className={`text-xs ${changeColor}`}>
              {Math.abs(change)}%
            </span>
            <span className="text-xs text-muted-foreground">较上周</span>
          </div>
        )}
        
        {description && (
          <p className="text-xs text-muted-foreground mt-2">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
