import React from 'react';

function ValueBadge({ value, min, max, type }) {
  const pct = ((value - min) / (max - min)) * 100;
  const color = type === 'mother'
    ? 'bg-purple-500'
    : type === 'father'
    ? 'bg-blue-500'
    : 'bg-gray-400';

  return (
    <div className="flex items-center gap-2">
      <span className="w-16 text-right font-mono text-sm tabular-nums">{value.toFixed(3)}</span>
      <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-gray-200 sm:block dark:bg-gray-600">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function FactorTable({ results }) {
  const { factors, motherTotal, fatherTotal, grandTotal } = results;

  return (
    <div className="card mb-6 animate-slide-up overflow-hidden">
      <div className="flex items-center gap-3 border-b p-6 dark:border-gray-700">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
          <svg className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 10h18M3 14h18M10 3v18" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Life Factor Values</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">All 7 factors with Mother, Father &amp; Total values</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50">
              <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Factor</th>
              <th className="px-4 py-3 text-left font-semibold text-purple-600 dark:text-purple-400">
                <span className="flex items-center gap-1">♀ Mother</span>
              </th>
              <th className="px-4 py-3 text-left font-semibold text-blue-600 dark:text-blue-400">
                <span className="flex items-center gap-1">♂ Father</span>
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Total</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300 hidden sm:table-cell">Range</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {factors.map((factor) => (
              <tr key={factor.name} className="factor-row transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                  {factor.name}
                </td>
                <td className="px-4 py-3">
                  <ValueBadge value={factor.mother} min={factor.min} max={factor.max} type="mother" />
                </td>
                <td className="px-4 py-3">
                  <ValueBadge value={factor.father} min={factor.min} max={factor.max} type="father" />
                </td>
                <td className="px-4 py-3 font-mono text-sm font-semibold text-gray-700 dark:text-gray-200 tabular-nums">
                  {factor.total.toFixed(3)}
                </td>
                <td className="px-4 py-3 text-xs text-gray-400 hidden sm:table-cell dark:text-gray-500">
                  {factor.min.toFixed(3)} – {factor.max.toFixed(3)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-semibold dark:bg-gray-700/50">
              <td className="px-4 py-3 text-gray-700 dark:text-gray-200">TOTAL</td>
              <td className="px-4 py-3 font-mono text-purple-700 dark:text-purple-300 tabular-nums">
                {motherTotal.toFixed(3)}
              </td>
              <td className="px-4 py-3 font-mono text-blue-700 dark:text-blue-300 tabular-nums">
                {fatherTotal.toFixed(3)}
              </td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-3 py-1 text-xs font-bold
                  ${Math.abs(grandTotal - 100) < 0.1
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                  }`}>
                  {grandTotal.toFixed(3)} / 100
                </span>
              </td>
              <td className="hidden sm:table-cell" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
