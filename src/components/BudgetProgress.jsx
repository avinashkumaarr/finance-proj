import React from 'react';

export default function BudgetProgress({ category, spent, limit }) {
  const percentage = Math.min((spent / limit) * 100, 100);
  const isDanger = percentage >= 90;
  const isWarning = percentage >= 75 && percentage < 90;
  
  let barColor = 'bg-emerald-500';
  if (isDanger) barColor = 'bg-red-500';
  else if (isWarning) barColor = 'bg-amber-500';
  
  const formattedSpent = `INR ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(spent)}`;
  const formattedLimit = `INR ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(limit)}`;

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-navy-800 dark:text-navy-100">{category}</span>
        <span className="text-navy-600 dark:text-navy-400">
          <span className={isDanger ? 'text-red-500 font-bold' : ''}>{formattedSpent}</span> / {formattedLimit}
        </span>
      </div>
      <div className="h-2 w-full bg-navy-100 dark:bg-navy-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${barColor} transition-all duration-500 ease-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
      {isDanger && <p className="text-xs text-red-500 mt-1">Nearing or exceeding budget limit!</p>}
    </div>
  );
}
