import React, { useState } from 'react';
import { useBudgets } from '../hooks/useBudgets';
import { useGoals } from '../hooks/useGoals';
import { useProfile } from '../hooks/useProfile';
import { useExpenses } from '../hooks/useExpenses';
import CategoryPicker from '../components/CategoryPicker';

export default function BudgetGoal() {
  const { budgets, upsertBudget } = useBudgets();
  const { goals, addGoal, updateGoalProgress, deleteGoal } = useGoals();
  const { profile } = useProfile();
  const { currentMonthExpenses, totalCurrentMonthSelected } = useExpenses();

  const [cat, setCat] = useState('Rent');
  const [limit, setLimit] = useState('');

  const [goalName, setGoalName] = useState('');
  const [goalAmount, setGoalAmount] = useState('');

  const handleSaveBudget = async () => {
    if (cat && limit) {
      await upsertBudget(cat, limit);
      setCat('Rent');
      setLimit('');
    }
  };

  const handleSaveGoal = async () => {
    if (goalName && goalAmount) {
      await addGoal({ name: goalName, target_amount: Number(goalAmount) });
      setGoalName('');
      setGoalAmount('');
    }
  };

  const balance = (profile?.salary || 0) - totalCurrentMonthSelected - (profile?.savings || 0);

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-5xl mx-auto space-y-8 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Budgets & Goals</h1>
        <p className="text-navy-500">Plan ahead and stay on track.</p>
      </div>

      <div className="p-6 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-2xl flex justify-between items-center text-emerald-900 dark:text-emerald-100">
        <div>
          <p className="text-sm font-medium mb-1 opacity-80">Remaining Balance (Estimated)</p>
          <h2 className="text-3xl font-bold">INR {balance.toLocaleString('en-IN')}</h2>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium opacity-80">Salary</p>
          <p className="font-bold">INR {(profile?.salary || 0).toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Set Budget</h2>
          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl border border-navy-100 dark:border-navy-800 shadow-sm">
            <CategoryPicker selected={cat} onChange={setCat} />
            <div className="mt-4 mt-r">
              <label className="block text-sm font-medium mb-1">Monthly Limit</label>
              <input type="number" value={limit} onChange={e=>setLimit(e.target.value)} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" placeholder="e.g. 5000" />
            </div>
            <button onClick={handleSaveBudget} className="w-full mt-4 bg-navy-900 text-white dark:bg-white dark:text-navy-900 py-3 rounded-xl font-bold">Save Budget</button>
          </div>

          <div className="space-y-3">
            {budgets.map(b => (
              <div key={b.id} className="flex justify-between p-4 bg-white dark:bg-charcoal border border-navy-100 dark:border-navy-800 rounded-xl">
                <span className="font-bold">{b.category}</span>
                <span className="text-navy-600 dark:text-navy-400">INR {b.monthly_limit}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Savings Goals</h2>
          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl border border-navy-100 dark:border-navy-800 shadow-sm">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Goal Name</label>
              <input type="text" value={goalName} onChange={e=>setGoalName(e.target.value)} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" placeholder="e.g. Vacation" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Target Amount</label>
              <input type="number" value={goalAmount} onChange={e=>setGoalAmount(e.target.value)} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" placeholder="e.g. 50000" />
            </div>
            <button onClick={handleSaveGoal} className="w-full mt-4 bg-emerald-500 text-white py-3 rounded-xl font-bold">Add Goal</button>
          </div>

          <div className="space-y-3">
            {goals.map(g => (
               <div key={g.id} className="p-4 bg-white dark:bg-charcoal border border-navy-100 dark:border-navy-800 rounded-xl">
                 <div className="flex justify-between mb-2">
                   <span className="font-bold">{g.name}</span>
                   <button onClick={() => deleteGoal(g.id)} className="text-red-500 text-xs font-bold">Delete</button>
                 </div>
                 <div className="flex justify-between text-sm mb-1 text-navy-500">
                    <span>INR {g.current_amount}</span>
                    <span>INR {g.target_amount}</span>
                 </div>
                 <div className="h-2 w-full bg-navy-100 dark:bg-navy-800 rounded-full overflow-hidden flex">
                   <div className="bg-emerald-500 h-full" style={{ width: `${Math.min((g.current_amount/g.target_amount)*100, 100)}%` }}></div>
                 </div>
                 <div className="mt-3 flex gap-2">
                    <input type="number" placeholder="Add amounts" onKeyDown={(e) => {
                      if(e.key === 'Enter') {
                        updateGoalProgress(g.id, Number(g.current_amount) + Number(e.target.value));
                        e.target.value = '';
                      }
                    }} className="flex-1 p-2 text-sm rounded bg-navy-50 dark:bg-navy-900 border border-navy-200 dark:border-navy-700"/>
                 </div>
               </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
