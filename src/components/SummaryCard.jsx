import React from 'react';

export default function SummaryCard({ title, amount, icon: Icon, colorClass = "bg-white dark:bg-charcoal text-navy-900 dark:text-white" }) {
  // Format as Indian Rupee
  const formattedAmount = `INR ${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(amount || 0)}`;

  return (
    <div className={`rounded-xl p-5 border border-navy-100 dark:border-navy-800 shadow-sm card-hover ${colorClass}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-medium opacity-80">{title}</h3>
        {Icon && <Icon size={20} className="opacity-70" />}
      </div>
      <p className="text-2xl font-bold tracking-tight">{formattedAmount}</p>
    </div>
  );
}
