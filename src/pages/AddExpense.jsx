import React from 'react';
import ExpenseForm from '../components/ExpenseForm';
import Sparkline from '../components/Charts/Sparkline';
import { useExpenses } from '../hooks/useExpenses';
import { useBudgets } from '../hooks/useBudgets';

export default function AddExpense() {
  const { currentMonthExpenses } = useExpenses();
  const { budgets } = useBudgets();

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-3xl mx-auto space-y-8 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add Expense</h1>
        <p className="text-navy-500">Log a new transaction.</p>
      </div>

      <ExpenseForm />

      <div className="mt-8">
        <h3 className="font-bold mb-4">Quick Limits Setup</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {budgets.slice(0,4).map(b => (
            <div key={b.id} className="bg-white dark:bg-charcoal p-4 rounded-xl border border-navy-100 dark:border-navy-800">
              <p className="text-xs text-navy-500 font-medium mb-1">{b.category}</p>
              <p className="font-bold mb-2">₹{b.monthly_limit}</p>
              <Sparkline 
                data={currentMonthExpenses.filter(e => e.category === b.category).map((e,i) => ({value: e.amount, idx: i}))} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
