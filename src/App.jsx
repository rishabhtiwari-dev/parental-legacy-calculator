import React, { useState, useEffect } from 'react';
import DateInput from './components/DateInput';
import FactorTable from './components/FactorTable';
import Charts from './components/Charts';
import ParentalLegacy from './components/ParentalLegacy';
import ExportButtons from './components/ExportButtons';
import SavedResults from './components/SavedResults';
import ThemeToggle from './components/ThemeToggle';
import { calculateValues } from './utils/calculator';

export default function App() {
  const [dob,          setDob]          = useState('');
  const [results,      setResults]      = useState(null);
  const [darkMode,     setDarkMode]     = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [savedResults, setSavedResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem('savedResults') || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  function handleDateChange(dateStr) {
    setDob(dateStr);
    setResults(dateStr ? calculateValues(dateStr) : null);
  }

  function handleSave() {
    if (!results) return;
    const entry = { dob, results, savedAt: new Date().toISOString() };
    const updated = [...savedResults, entry];
    setSavedResults(updated);
    localStorage.setItem('savedResults', JSON.stringify(updated));
  }

  function handleLoad(item) {
    setDob(item.dob);
    setResults(item.results);
  }

  function handleDelete(index) {
    const updated = savedResults.filter((_, i) => i !== index);
    setSavedResults(updated);
    localStorage.setItem('savedResults', JSON.stringify(updated));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50
                    dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="mx-auto max-w-5xl px-4 py-8">

        {/* ── Header ── */}
        <header className="mb-8 flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              {/* DNA icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl
                              bg-gradient-to-br from-purple-500 to-blue-600 shadow-lg">
                <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white
                               sm:text-3xl">
                  Parental Legacy
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    {' '}Calculator
                  </span>
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Life Factors Analysis Based on Date of Birth
                </p>
              </div>
            </div>
          </div>
          <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode((d) => !d)} />
        </header>

        {/* ── Input ── */}
        <DateInput dob={dob} onDateChange={handleDateChange} />

        {/* ── Results ── */}
        {results && (
          <div id="results-section">
            <ParentalLegacy results={results} />
            <FactorTable results={results} />
            <Charts results={results} />
          </div>
        )}

        {/* ── Export / Save ── */}
        {results && (
          <ExportButtons results={results} dob={dob} onSave={handleSave} />
        )}

        {/* ── Welcome state ── */}
        {!results && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full
                            bg-purple-100 dark:bg-purple-900/30">
              <svg className="h-10 w-10 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-800 dark:text-gray-200">
              Enter your Date of Birth
            </h2>
            <p className="max-w-sm text-sm text-gray-500 dark:text-gray-400">
              Select a date above to instantly generate your Parental Legacy profile
              across 7 key life dimensions, with visual charts and export options.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: '♀', label: 'Mother Legacy', desc: 'Odd-day dominance', color: 'purple' },
                { icon: '♂', label: 'Father Legacy', desc: 'Even-day dominance', color: 'blue' },
                { icon: 'Σ', label: 'Grand Total', desc: 'Always sums to 100', color: 'gray' },
              ].map(({ icon, label, desc, color }) => (
                <div key={label}
                  className={`rounded-xl border p-4 text-left
                    ${color === 'purple' ? 'border-purple-100 bg-purple-50 dark:border-purple-900/30 dark:bg-purple-900/10'
                    : color === 'blue'   ? 'border-blue-100 bg-blue-50 dark:border-blue-900/30 dark:bg-blue-900/10'
                    :                      'border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50'}`}>
                  <span className="text-2xl">{icon}</span>
                  <p className={`mt-1 font-semibold
                    ${color === 'purple' ? 'text-purple-700 dark:text-purple-300'
                    : color === 'blue'   ? 'text-blue-700 dark:text-blue-300'
                    :                      'text-gray-700 dark:text-gray-300'}`}>{label}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Saved Results ── */}
        <SavedResults
          savedResults={savedResults}
          onLoad={handleLoad}
          onDelete={handleDelete}
        />

        {/* ── Footer ── */}
        <footer className="mt-10 border-t py-6 text-center text-xs text-gray-400 dark:border-gray-800">
          Parental Legacy &amp; Life Factors Calculator · Built with React + Recharts
        </footer>
      </div>
    </div>
  );
}
