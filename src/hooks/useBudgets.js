import { useExpenseStore } from '../store/expenseStore';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export function useBudgets() {
  const { budgets = [], fetchBudgets } = useExpenseStore();
  const { user } = useAuthStore();
  
  const safeBudgets = Array.isArray(budgets) ? budgets : [];

  const upsertBudget = async (category, limit) => {
    if (!user) return;
    
    // Check if exists
    const existing = safeBudgets.find(b => b.category === category);
    
    if (existing) {
      await supabase.from('budgets').update({ monthly_limit: limit }).eq('id', existing.id);
    } else {
      await supabase.from('budgets').insert([{ user_id: user.id, category, monthly_limit: limit }]);
    }
    
    await fetchBudgets();
  };

  return {
    budgets: safeBudgets,
    upsertBudget
  };
}
