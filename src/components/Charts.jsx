import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  PieChart, Pie, Cell, Sector,
} from 'recharts';

const MOTHER_COLOR = '#9333ea';
const FATHER_COLOR = '#2563eb';

/* ── Abbreviated factor names for chart labels ── */
const SHORT = {
  'Genetic Inheritance':    'Genetic',
  'Constitutional Vitality':'Const.',
  'Mental Patterns':        'Mental',
  'Intellectual Capacity':  'Intellect.',
  'Emotional Foundation':   'Emotional',
  'Spiritual Lineage':      'Spiritual',
  'Soul Connections':       'Soul',
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <p className="mb-1 text-xs font-semibold text-gray-500 dark:text-gray-400">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-sm font-medium" style={{ color: p.fill || p.color }}>
          {p.name}: <span className="font-mono">{Number(p.value).toFixed(3)}</span>
        </p>
      ))}
    </div>
  );
}

function ActiveShape({ cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value }) {
  return (
    <g>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius + 10}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
      <text x={cx} y={cy - 8} textAnchor="middle" fill={fill} className="text-sm font-bold">
        {payload.name}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="#666" style={{ fontSize: 12 }}>
        {value.toFixed(3)} ({(percent * 100).toFixed(1)}%)
      </text>
    </g>
  );
}

export default function Charts({ results }) {
  const { factors, motherTotal, fatherTotal } = results;
  const [activeIndex, setActiveIndex] = useState(0);

  const barData = factors.map((f) => ({
    name: SHORT[f.name] || f.name,
    Mother: f.mother,
    Father: f.father,
  }));

  const radarData = factors.map((f) => ({
    factor: SHORT[f.name] || f.name,
    Mother: f.mother,
    Father: f.father,
    fullMark: f.max,
  }));

  const pieData = [
    { name: 'Mother', value: motherTotal },
    { name: 'Father', value: fatherTotal },
  ];

  return (
    <div className="mb-6 grid gap-6 lg:grid-cols-2">

      {/* Bar Chart */}
      <div className="card animate-slide-up p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-white">
          Factor Comparison — Mother vs Father
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Mother" fill={MOTHER_COLOR} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Father" fill={FATHER_COLOR} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Radar Chart */}
      <div className="card animate-slide-up p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-white">
          Legacy Profile — Radar View
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="factor" tick={{ fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={['auto', 'auto']} tick={{ fontSize: 9 }} />
            <Radar name="Mother" dataKey="Mother" stroke={MOTHER_COLOR} fill={MOTHER_COLOR} fillOpacity={0.25} />
            <Radar name="Father" dataKey="Father" stroke={FATHER_COLOR} fill={FATHER_COLOR} fillOpacity={0.25} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart — full width on md, half on lg */}
      <div className="card animate-slide-up p-6 lg:col-span-2">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-white">
          Total Legacy Split — Grand Total = {(motherTotal + fatherTotal).toFixed(3)}
        </h3>
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <ResponsiveContainer width={320} height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                dataKey="value"
                activeIndex={activeIndex}
                activeShape={<ActiveShape />}
                onMouseEnter={(_, idx) => setActiveIndex(idx)}
              >
                <Cell fill={MOTHER_COLOR} />
                <Cell fill={FATHER_COLOR} />
              </Pie>
              <Tooltip formatter={(v) => v.toFixed(3)} />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex flex-col gap-3">
            {pieData.map((entry, i) => (
              <div key={entry.name} className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: i === 0 ? MOTHER_COLOR : FATHER_COLOR }} />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {entry.name}:
                  <span className="ml-2 font-mono font-bold">{entry.value.toFixed(3)}</span>
                  <span className="ml-1 text-xs text-gray-400">
                    ({((entry.value / (motherTotal + fatherTotal)) * 100).toFixed(1)}%)
                  </span>
                </span>
              </div>
            ))}
            <div className="mt-2 rounded-lg bg-gray-50 px-4 py-2 dark:bg-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Grand Total</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white font-mono">
                {(motherTotal + fatherTotal).toFixed(3)}
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
