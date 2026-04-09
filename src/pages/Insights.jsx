import React, { useEffect, useState } from 'react';
import { useInsights } from '../hooks/useInsights';
import { useExpenses } from '../hooks/useExpenses';
import { useBudgets } from '../hooks/useBudgets';
import { useProfile } from '../hooks/useProfile';
import { InsightCard, WarningCard } from '../components/InsightCards';
import { RefreshCw } from 'lucide-react';

export default function Insights() {
  const { fetchInsights, loading } = useInsights();
  const { expenses } = useExpenses();
  const { budgets } = useBudgets();
  const { profile } = useProfile();
  
  const [data, setData] = useState({ insights: [], suggestions: [], warnings: [] });

  const loadInsights = async (force = false) => {
    const res = await fetchInsights(expenses, budgets, force);
    if (res) setData(res);
  };

  useEffect(() => {
    loadInsights();
  }, [profile, expenses, budgets]); // in a real app might just rely on mount

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-4xl mx-auto space-y-8 animate-slide-up">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Insights</h1>
          <p className="text-navy-500">Personalized intelligence from open models.</p>
        </div>
        <button 
          onClick={() => loadInsights(true)}
          disabled={loading}
          className="p-2 border border-navy-200 dark:border-navy-700 rounded-xl hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-bold mb-3 border-b border-navy-100 dark:border-navy-800 pb-2">Warnings & Risks</h2>
          {data.warnings.length > 0 ? (
            data.warnings.map((w, i) => <WarningCard key={i} text={w.warning} severity={w.severity} category={w.category} />)
          ) : (
             <p className="text-navy-400 text-sm italic">{loading ? 'Analyzing...' : 'No critical warnings at the moment.'}</p>
          )}
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3 border-b border-navy-100 dark:border-navy-800 pb-2">Strategies & Suggestions</h2>
          {data.suggestions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.suggestions.map((s, i) => <InsightCard key={i} text={s.suggestion} tag={s.tag} />)}
            </div>
          ) : (
             <p className="text-navy-400 text-sm italic">{loading ? 'Formulating advice...' : 'Check back when you have more data.'}</p>
          )}
        </section>
      </div>
    </div>
  );
}
