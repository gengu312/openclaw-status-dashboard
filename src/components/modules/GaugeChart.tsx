import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import type { GaugeChartModule } from '@/types';

export function GaugeChart({ module }: { module: GaugeChartModule }) {
  const { title, value, min, max, unit = '', ranges, height = 250 } = module;

  const percentage = ((value - min) / (max - min)) * 100;

  const defaultRanges = [
    { min: 0, max: 60, color: '#4ade80' },
    { min: 60, max: 80, color: '#fbbf24' },
    { min: 80, max: 100, color: '#f87171' },
  ];

  const activeRanges = ranges || defaultRanges;

  const gaugeColor = useMemo(() => {
    const range = activeRanges.find(r => percentage >= r.min && percentage <= r.max);
    return range?.color || '#4a90e2';
  }, [percentage, activeRanges]);

  // Create gauge data (background arc + value arc)
  const data = useMemo(() => {
    const valueAngle = (percentage / 100) * 180;
    return [
      { name: 'value', value: valueAngle, color: gaugeColor },
      { name: 'empty', value: 180 - valueAngle, color: 'hsl(var(--border))' },
      { name: 'hidden', value: 180, color: 'transparent' },
    ];
  }, [percentage, gaugeColor]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="80%"
              startAngle={180}
              endAngle={0}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center value display */}
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 pointer-events-none">
          <div className="text-3xl font-bold" style={{ color: gaugeColor }}>
            {value}{unit}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {min}{unit} - {max}{unit}
          </div>
        </div>

        {/* Range indicators */}
        <div className="flex justify-center gap-4 mt-2">
          {activeRanges.map((range, i) => (
            <div key={i} className="flex items-center gap-1">
              <div 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: range.color }}
              />
              <span className="text-xs text-muted-foreground">
                {range.min}-{range.max}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
