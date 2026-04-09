import React from 'react';

const typeColors = {
  'Impulsive Spender': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800',
  'Emotional Buyer': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
  'Mindful Spender': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
  'Over-Committed': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800',
  'Goal-Oriented': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
  'Strategic Saver': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
  'Unknown': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700'
};

export default function PersonTypeBadge({ type, className = '' }) {
  const safeType = type || 'Unknown';
  const colorClasses = typeColors[safeType] || typeColors['Unknown'];

  return (
    <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${colorClasses} ${className}`}>
      {safeType}
    </div>
  );
}
