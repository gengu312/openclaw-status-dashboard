import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from 'recharts';
import type { LineChartModule } from '@/types';

const defaultColors = ['#4a90e2', '#4ade80', '#fbbf24', '#f87171', '#a78bfa'];

export function LineChart({ module }: { module: LineChartModule }) {
  const { title, xAxis, series, showLegend = true, height = 300 } = module;
  // showArea is used implicitly by Area component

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
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              {series.map((s, i) => (
                <linearGradient key={s.name} id={`gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors[i]} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chartColors[i]} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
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
              tickFormatter={(value) => `${value}`}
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
            />
            {showLegend && (
              <Legend 
                wrapperStyle={{ paddingTop: '10px' }}
                iconType="circle"
              />
            )}
            {series.map((s, i) => (
              <Area
                key={s.name}
                type="monotone"
                dataKey={s.name}
                stroke={chartColors[i]}
                strokeWidth={2}
                fill={`url(#gradient-${i})`}
                fillOpacity={1}
                dot={{ fill: chartColors[i], strokeWidth: 0, r: 3 }}
                activeDot={{ r: 5, stroke: chartColors[i], strokeWidth: 2 }}
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
