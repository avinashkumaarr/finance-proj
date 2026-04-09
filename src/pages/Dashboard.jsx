import React, { useMemo, useEffect, useState } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import { useBudgets } from '../hooks/useBudgets';
import { useProfile } from '../hooks/useProfile';
import { useInsights } from '../hooks/useInsights';
import PieChart from '../components/Charts/PieChart';
import BarChart from '../components/Charts/BarChart';
import TrendChart from '../components/Charts/TrendChart';
import BudgetProgress from '../components/BudgetProgress';
import { InsightCard } from '../components/InsightCards';
import { format, parseISO, subMonths } from 'date-fns';

export default function Dashboard() {
  const { currentMonthExpenses, expenses } = useExpenses();
  const { budgets } = useBudgets();
  const { profile } = useProfile();
  const { fetchInsights } = useInsights();
  const [smartInsights, setSmartInsights] = useState([]);

  useEffect(() => {
    fetchInsights(expenses, budgets).then(res => {
      if (res && res.insights) {
        setSmartInsights(res.insights);
      }
    });
  }, [fetchInsights, expenses, budgets]);

  // Total current vs last
  const totalCurrent = useMemo(() => currentMonthExpenses.reduce((s, e) => s + Number(e.amount), 0), [currentMonthExpenses]);
  
  const totalLast = useMemo(() => {
    const lastMonth = subMonths(new Date(), 1);
    return expenses
      .filter(e => new Date(e.date).getMonth() === lastMonth.getMonth())
      .reduce((s, e) => s + Number(e.amount), 0);
  }, [expenses]);
  
  const pctChange = totalLast === 0 ? 0 : ((totalCurrent - totalLast) / totalLast) * 100;

  // Pie chart data
  const categoryData = useMemo(() => {
    const map = {};
    currentMonthExpenses.forEach(e => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });
    return Object.keys(map).map(k => ({ name: k, value: map[k] }));
  }, [currentMonthExpenses]);

  // Bar chart data (Weekly grouped roughly by day for this month, or category if easier)
  const dailyData = useMemo(() => {
    const map = {};
    currentMonthExpenses.forEach(e => {
      const day = format(parseISO(e.date), 'dd MMM');
      map[day] = (map[day] || 0) + Number(e.amount);
    });
    return Object.keys(map).map(k => ({ name: k, value: map[k] })).sort((a,b) => new Date(a.name) - new Date(b.name));
  }, [currentMonthExpenses]);

  // Trend data
  const trendData = useMemo(() => {
    const map = {};
    // last 6 months dummy/real logic - actually let's group all expenses by month-year
    expenses.forEach(e => {
      const month = format(parseISO(e.date), 'MMM yyyy');
      if (!map[month]) map[month] = { date: month, Need: 0, Want: 0, Saving: 0 };
      if (['Need', 'Want', 'Saving'].includes(e.tag)) {
        map[month][e.tag] += Number(e.amount);
      }
    });
    // return sorted by string approach (roughly works if we take last 6)
    return Object.values(map).reverse().slice(-6); // assuming expenses are sorted desc
  }, [expenses]);

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-slide-up">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-navy-500">Your spending analytics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl col-span-1 lg:col-span-2">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm font-medium text-navy-500">Total Spent (This Month)</p>
              <h2 className="text-4xl font-bold">₹{totalCurrent.toLocaleString('en-IN')}</h2>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-bold ${pctChange > 0 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {pctChange > 0 ? '+' : ''}{pctChange.toFixed(1)}% vs Last Month
            </div>
          </div>
          
          <div className="mt-8 border-t border-navy-100 dark:border-navy-800 pt-6">
            <h3 className="font-bold mb-4">Daily Spending</h3>
            <BarChart data={dailyData} />
          </div>
        </div>

        <div className="space-y-6 col-span-1">
          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
            <h3 className="font-bold mb-6">Categories</h3>
            <PieChart data={categoryData} />
          </div>
          
          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
            <h3 className="font-bold mb-4">Budgets</h3>
            {budgets.length === 0 ? (
              <p className="text-sm text-navy-400">No budgets set.</p>
            ) : (
              budgets.map(b => {
                const spent = currentMonthExpenses.filter(e => e.category === b.category).reduce((s, e) => s + Number(e.amount), 0);
                return <BudgetProgress key={b.id} category={b.category} limit={b.monthly_limit} spent={spent} />;
              })
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
          <h3 className="font-bold mb-4">Trends (Needs vs Wants)</h3>
          <TrendChart data={trendData} />
        </div>
        
        <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
          <h3 className="font-bold mb-4">Smart Insights</h3>
          {smartInsights.length > 0 ? (
            smartInsights.map((ins, i) => (
              <InsightCard key={i} text={ins.insight} />
            ))
          ) : (
            <p className="text-sm text-navy-400">Loading AI insights...</p>
          )}
        </div>
      </div>
    </div>
  );
}
