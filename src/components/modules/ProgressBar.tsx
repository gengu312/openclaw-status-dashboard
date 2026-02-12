import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { ProgressModule } from '@/types';

function getProgressColor(percentage: number): string {
  if (percentage < 60) return 'bg-blue-500';
  if (percentage < 80) return 'bg-amber-500';
  return 'bg-red-500';
}

function ProgressItemComponent({ item }: { item: import('@/types').ProgressItem }) {
  const percentage = Math.min((item.value / item.max) * 100, 100);
  const colorClass = getProgressColor(percentage);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-sm text-muted-foreground">
                {item.value}{item.unit} / {item.max}{item.unit}
              </span>
            </div>
            <div className="relative h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`absolute inset-y-0 left-0 rounded-full transition-all duration-600 ease-out ${colorClass}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="text-right text-xs text-muted-foreground">
              {percentage.toFixed(1)}%
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{item.label}: {percentage.toFixed(1)}%</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function ProgressBar({ module }: { module: ProgressModule }) {
  const { title, items } = module;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {items.map((item, index) => (
            <ProgressItemComponent key={index} item={item} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
