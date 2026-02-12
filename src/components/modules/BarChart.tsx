import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { BarChartModule } from '@/types';

const defaultColors = ['#4a90e2', '#4ade80', '#fbbf24', '#f87171', '#a78bfa'];

export function BarChart({ module }: { module: BarChartModule }) {
  const { title, xAxis, series, stacked = false, showLegend = true, height = 300 } = module;

  const data = useMemo(() => {
    return xAxis.map((label, index) => {
      const point: Record<string, string | number> = { name: label };
      series.forEach((s) => {
        point[s.name] = s.data[index] ?? 0;
      });
      return point;
    });
  }, [xAxis, series]);

  const chartColors = useMemo(() => {
    return series.map((s, i) => s.color || defaultColors[i % defaultColors.length]);
  }, [series]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <ReBarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
                color: 'hsl(var(--card-foreground))',
              }}
              itemStyle={{ color: 'hsl(var(--card-foreground))' }}
              labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
              cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
            />
            {showLegend && (
              <Legend 
                wrapperStyle={{ paddingTop: '10px' }}
                iconType="circle"
              />
            )}
            {series.map((s, i) => (
              <Bar
                key={s.name}
                dataKey={s.name}
                fill={chartColors[i]}
                radius={[4, 4, 0, 0]}
                stackId={stacked ? 'stack' : undefined}
              />
            ))}
          </ReBarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
