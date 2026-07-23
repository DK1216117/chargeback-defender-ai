import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AreaChartCardProps {
  title: string;
  value?: string | number;
  change?: string | number;
  data: any[];
  dataKey: string;
  xAxisKey: string;
  height?: number;
  color?: string;
}

export const AreaChartCard: React.FC<AreaChartCardProps> = ({
  title,
  value,
  change,
  data,
  dataKey,
  xAxisKey,
  height = 240,
  color = '#a855f7' // Brand purple
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0b0d12]/95 border border-white/10 rounded-xl p-3 shadow-xl backdrop-blur-md">
          <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">{payload[0].payload[xAxisKey]}</p>
          <p className="text-sm font-bold text-purple-400">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 shadow-sm hover:border-white/10 transition-all duration-200">
      <div className="flex justify-between items-start mb-5">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</p>
          {value && <h3 className="text-2xl font-extrabold text-gray-200 mt-1">{value}</h3>}
        </div>
        {change && (
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950/20 px-2 py-0.5 border border-emerald-500/10 rounded-full">
            {change}
          </span>
        )}
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="areaColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.25}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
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
              tickFormatter={(v) => `$${v / 1000}k`}
              tick={{ fill: '#4b5563', fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#areaColor)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
