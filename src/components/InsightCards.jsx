import React from 'react';
import { Lightbulb, AlertTriangle } from 'lucide-react';

export function InsightCard({ text, tag, type = "insight" }) {
  return (
    <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-800/50 relative overflow-hidden mb-3">
      <div className="flex gap-3">
        <div className="mt-0.5 text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg h-fit">
          <Lightbulb size={18} />
        </div>
        <div>
          <p className="text-sm font-medium text-navy-800 dark:text-navy-100 leading-relaxed">{text}</p>
          {tag && (
            <span className="inline-block mt-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 rounded">
              {tag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function WarningCard({ text, severity, category }) {
  const isHigh = severity === 'high';
  const isMedium = severity === 'medium';
  
  const colors = {
    high: 'border-red-200 bg-red-50 text-red-800 dark:bg-red-900/20 dark:border-red-900/50 dark:text-red-200',
    medium: 'border-amber-200 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:border-amber-900/50 dark:text-amber-200',
    low: 'border-blue-200 bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:border-blue-900/50 dark:text-blue-200'
  };
  
  const iconColors = {
    high: 'text-red-500',
    medium: 'text-amber-500',
    low: 'text-blue-500'
  };

  return (
    <div className={`p-4 rounded-xl border mb-3 flex gap-3 ${colors[severity || 'low']}`}>
      <div className={`mt-0.5 ${iconColors[severity || 'low']}`}>
        <AlertTriangle size={18} />
      </div>
      <div>
        <p className="text-sm font-medium leading-relaxed">{text}</p>
        {category && (
          <span className={`inline-block mt-1 text-[11px] font-bold opacity-80 uppercase tracking-wide`}>
            {category}
          </span>
        )}
      </div>
    </div>
  );
}
