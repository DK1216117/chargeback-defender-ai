import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface BarChartCardProps {
  title: string;
  data: any[];
  bars: { key: string; color: string; name: string }[];
  xAxisKey: string;
  height?: number;
}

export const BarChartCard: React.FC<BarChartCardProps> = ({
  title,
  data,
  bars,
  xAxisKey,
  height = 240
}) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0b0d12]/95 border border-white/10 rounded-xl p-3 shadow-xl backdrop-blur-md text-xs font-semibold">
          <p className="text-gray-500 uppercase mb-1.5">{payload[0].payload[xAxisKey]}</p>
          <div className="space-y-1">
            {payload.map((p: any, idx: number) => (
              <p key={idx} style={{ color: p.color }}>
                {p.name}: <span className="text-gray-200 ml-1 font-bold">{p.value} cases</span>
              </p>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 shadow-sm hover:border-white/10 transition-all duration-200">
      <div className="flex justify-between items-start mb-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</p>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis
              dataKey={xAxisKey}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#4b5563', fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#4b5563', fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 10, fontWeight: 600, color: '#9ca3af' }}
            />
            {bars.map((b) => (
              <Bar
                key={b.key}
                dataKey={b.key}
                name={b.name}
                fill={b.color}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
