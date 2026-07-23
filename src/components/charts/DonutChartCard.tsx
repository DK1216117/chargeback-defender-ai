import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DonutChartCardProps {
  title: string;
  data: { name: string; value: number; color: string }[];
  height?: number;
}

export const DonutChartCard: React.FC<DonutChartCardProps> = ({
  title,
  data,
  height = 240
}) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0b0d12]/95 border border-white/10 rounded-xl p-2.5 shadow-xl backdrop-blur-md text-xs font-semibold text-gray-200">
          <p className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: payload[0].payload.color }}
            />
            {payload[0].name}: <span className="text-purple-400 font-bold">{payload[0].value}%</span>
          </p>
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

      <div style={{ width: '100%', height }} className="relative flex justify-center items-center">
        <ResponsiveContainer>
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
              ))}
            </Pie>
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              iconSize={6}
              wrapperStyle={{ fontSize: 9, fontWeight: 600, color: '#9ca3af', paddingTop: 10 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
