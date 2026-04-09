import { useExpenseStore } from '../store/expenseStore';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export function useGoals() {
  const { goals, fetchGoals } = useExpenseStore();
  const { user } = useAuthStore();

  const addGoal = async (goalData) => {
    if (!user) return;
    await supabase.from('goals').insert([{ ...goalData, user_id: user.id }]);
    await fetchGoals();
  };

  const updateGoalProgress = async (id, currentAmount) => {
    await supabase.from('goals').update({ current_amount: currentAmount }).eq('id', id);
    await fetchGoals();
  };

  const deleteGoal = async (id) => {
    await supabase.from('goals').delete().eq('id', id);
    await fetchGoals();
  };

  return {
    goals,
    addGoal,
    updateGoalProgress,
    deleteGoal
  };
}
