import React, { useState } from 'react';

export default function SavedResults({ savedResults, onLoad, onDelete }) {
  const [expanded, setExpanded] = useState(false);

  if (!savedResults.length) return null;

  const displayed = expanded ? savedResults : savedResults.slice(-3).reverse();

  return (
    <div className="card no-print mt-6 animate-fade-in p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
          Saved Results
          <span className="ml-2 rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
            {savedResults.length}
          </span>
        </h3>
        {savedResults.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-purple-600 hover:underline dark:text-purple-400"
          >
            {expanded ? 'Show less' : `Show all ${savedResults.length}`}
          </button>
        )}
      </div>

      <div className="space-y-2">
        {displayed.map((item, i) => {
          const idx = expanded ? savedResults.length - 1 - i : savedResults.length - 1 - i;
          const realIdx = savedResults.indexOf(item);
          const savedAt = new Date(item.savedAt).toLocaleString();

          return (
            <div
              key={item.savedAt}
              className="flex items-center justify-between rounded-lg border border-gray-100
                         bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-700/50"
            >
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  DOB: {item.results?.dobDisplay || item.dob}
                </p>
                <p className="text-xs text-gray-400">
                  {item.results?.dominantParent} dominant · saved {savedAt}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onLoad(item)}
                  className="btn-primary text-xs px-3 py-1.5"
                >
                  Load
                </button>
                <button
                  onClick={() => onDelete(realIdx)}
                  className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600
                             hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
