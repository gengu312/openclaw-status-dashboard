import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  RadarChart as ReRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { RadarChartModule } from '@/types';

const defaultColors = ['#4a90e2', '#4ade80', '#fbbf24', '#f87171'];

export function RadarChart({ module }: { module: RadarChartModule }) {
  const { title, indicators, series, height = 300 } = module;

  const data = useMemo(() => {
    return indicators.map((indicator, index) => {
      const point: Record<string, string | number> = { 
        indicator: indicator.name,
        fullMark: indicator.max 
      };
      series.forEach((s) => {
        point[s.name] = s.data[index] ?? 0;
      });
      return point;
    });
  }, [indicators, series]);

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
          <ReRadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis 
              dataKey="indicator" 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 'auto']} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
              stroke="hsl(var(--border))"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
                color: 'hsl(var(--card-foreground))',
              }}
              itemStyle={{ color: 'hsl(var(--card-foreground))' }}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '10px' }}
              iconType="circle"
            />
            {series.map((s, i) => (
              <Radar
                key={s.name}
                name={s.name}
                dataKey={s.name}
                stroke={chartColors[i]}
                fill={chartColors[i]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            ))}
          </ReRadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
