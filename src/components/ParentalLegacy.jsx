import React from 'react';

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

function StatCard({ label, value, color, icon }) {
  return (
    <div className={`rounded-xl p-4 ${color}`}>
      <div className="mb-1 flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <span className="text-xs font-medium uppercase tracking-wide opacity-80">{label}</span>
      </div>
      <p className="text-2xl font-bold">{typeof value === 'number' ? value.toFixed(3) : value}</p>
    </div>
  );
}

export default function ParentalLegacy({ results }) {
  const { dominantParent, isOddDay, motherTotal, fatherTotal, grandTotal, day, month, year } = results;
  const motherPct = ((motherTotal / grandTotal) * 100).toFixed(1);
  const fatherPct = ((fatherTotal / grandTotal) * 100).toFixed(1);

  return (
    <div className="card mb-6 animate-slide-up overflow-hidden p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Parental Legacy Analysis</h2>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Born on {String(day).padStart(2,'0')} {MONTH_NAMES[month-1]} {year}
            &nbsp;·&nbsp; Day {day} ({isOddDay ? 'Odd' : 'Even'})
          </p>
        </div>

        <div className={`flex items-center gap-2 rounded-full px-4 py-2 font-semibold
          ${isOddDay
            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
          }`}>
          {isOddDay
            ? <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            : <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
              </svg>
          }
          {dominantParent} Legacy Dominant
        </div>
      </div>

      {/* Dominance Bar */}
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-xs font-medium">
          <span className="text-purple-600 dark:text-purple-400">Mother {motherPct}%</span>
          <span className="text-blue-600 dark:text-blue-400">Father {fatherPct}%</span>
        </div>
        <div className="h-4 overflow-hidden rounded-full bg-blue-200 dark:bg-blue-900/40">
          <div
            className="h-full rounded-full bg-purple-500 transition-all duration-700"
            style={{ width: `${motherPct}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          label="Mother Total"
          value={motherTotal}
          color="bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
          icon="♀"
        />
        <StatCard
          label="Father Total"
          value={fatherTotal}
          color="bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
          icon="♂"
        />
        <StatCard
          label="Grand Total"
          value={grandTotal}
          color="bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          icon="Σ"
        />
        <StatCard
          label="Dominant Parent"
          value={dominantParent}
          color={isOddDay
            ? 'bg-purple-600 text-white dark:bg-purple-700'
            : 'bg-blue-600 text-white dark:bg-blue-700'}
          icon={isOddDay ? '♀' : '♂'}
        />
      </div>
    </div>
  );
}
