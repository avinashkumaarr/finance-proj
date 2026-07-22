import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../hooks/useProfile';
import { useExpenses } from '../hooks/useExpenses';
import { useBudgets } from '../hooks/useBudgets';
import { ArrowRight, PlusCircle, Lightbulb, Wallet, PieChart, Target } from 'lucide-react';
import PersonTypeBadge from '../components/PersonTypeBadge';
import SummaryCard from '../components/SummaryCard';
import { format, parseISO } from 'date-fns';

export default function Home() {
  const { profile } = useProfile();
  const { currentMonthExpenses, expenses } = useExpenses();
  const { budgets } = useBudgets();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const totalSpent = useMemo(() => {
    return currentMonthExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
  }, [currentMonthExpenses]);

  const totalBudget = useMemo(() => {
    return budgets.reduce((sum, b) => sum + Number(b.monthly_limit), 0);
  }, [budgets]);

  const budgetLeft = Math.max(totalBudget - totalSpent, 0);

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-slide-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-1">
            {getGreeting()}, {profile?.full_name?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-navy-500 dark:text-navy-400">Here's your financial snapshot.</p>
        </div>
        <PersonTypeBadge type={profile?.person_type} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard 
          title="This Month Spending" 
          amount={totalSpent} 
          icon={Wallet} 
          colorClass="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-none"
        />
        <SummaryCard 
          title="Budget Remaining" 
          amount={budgetLeft} 
          icon={PieChart} 
        />
        <SummaryCard 
          title="Savings Progress" 
          amount={profile?.savings || 0} 
          icon={Target} 
        />
      </div>

      <div className="flex gap-4">
        <Link to="/add-expense" className="flex-1 flex items-center justify-center gap-2 bg-navy-900 dark:bg-white text-white dark:text-navy-900 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity">
          <PlusCircle size={20} /> Add Expense
        </Link>
        <Link to="/insights" className="flex-1 flex items-center justify-center gap-2 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 py-4 rounded-xl font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors">
          <Lightbulb size={20} /> View Insights
        </Link>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Recent Expenses</h2>
          <Link to="/history" className="text-emerald-500 font-semibold text-sm flex items-center gap-1 hover:underline">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="bg-white dark:bg-charcoal rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800 overflow-hidden text-sm">
          {expenses.length === 0 ? (
            <div className="p-8 text-center text-navy-400">No expenses recorded yet.</div>
          ) : (
            <div className="divide-y divide-navy-100 dark:divide-navy-800">
              {expenses.slice(0, 3).map(e => (
                <div key={e.id} className="flex justify-between items-center p-4 hover:bg-navy-50 dark:hover:bg-navy-900/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-navy-100 dark:bg-navy-800 flex items-center justify-center text-lg">
                      {e.category?.charAt(0) || '?'}
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900 dark:text-white leading-tight">{e.category || 'Unknown'}</p>
                      <p className="text-xs text-navy-500">{e.purpose || (e.date ? format(parseISO(e.date), 'MMM dd, yyyy') : 'No Date')}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{e.amount}</p>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-navy-400">{e.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
