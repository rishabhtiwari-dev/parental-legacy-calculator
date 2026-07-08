import React, { useState } from 'react';
import { validateDOB } from '../utils/calculator';

export default function DateInput({ dob, onDateChange }) {
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  function handleChange(e) {
    const val = e.target.value;
    const err = validateDOB(val);
    setError(err || '');
    if (!err) onDateChange(val);
    else onDateChange('');
  }

  return (
    <div className="card mb-6 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/40">
          <svg className="h-5 w-5 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Enter Date of Birth</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Values auto-generate based on your birth date
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <label htmlFor="dob" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Date of Birth
          </label>
          <input
            id="dob"
            type="date"
            value={dob}
            onChange={handleChange}
            max={today}
            min="1900-01-01"
            className={`w-full rounded-lg border px-4 py-2.5 text-sm shadow-sm
                        transition focus:outline-none focus:ring-2
                        dark:bg-gray-700 dark:text-white
                        ${error
                          ? 'border-red-400 focus:ring-red-400 dark:border-red-500'
                          : 'border-gray-300 focus:border-purple-500 focus:ring-purple-400 dark:border-gray-600'
                        }`}
          />
          {error && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" clipRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0
                     1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" />
              </svg>
              {error}
            </p>
          )}
        </div>

        <div className="sm:pt-6">
          <div className="rounded-lg bg-purple-50 px-4 py-2 text-xs text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
            <span className="font-semibold">Odd day</span> → Mother dominant
            <span className="mx-2">·</span>
            <span className="font-semibold">Even day</span> → Father dominant
          </div>
        </div>
      </div>
    </div>
  );
}
