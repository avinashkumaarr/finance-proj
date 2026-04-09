import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { useAuthStore } from './authStore';

export const useExpenseStore = create((set, get) => ({
  expenses: [],
  budgets: [],
  goals: [],
  loading: false,

  fetchExpenses: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    set({ loading: true });
    
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error('Error fetching expenses:', error);
    } else {
      set({ expenses: data });
    }
    set({ loading: false });
  },

  fetchBudgets: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    const { data, error } = await supabase
      .from('budgets')
      .select('*')
      .eq('user_id', user.id);
      
    if (!error && data) {
      set({ budgets: data });
    }
  },

  fetchGoals: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', user.id);
      
    if (!error && data) {
      set({ goals: data });
    }
  },
  
  fetchAllData: async () => {
    await Promise.all([
      get().fetchExpenses(),
      get().fetchBudgets(),
      get().fetchGoals()
    ]);
  },
  
  addExpense: async (expenseData) => {
    const user = useAuthStore.getState().user;
    if (!user) return { error: 'Not authenticated' };
    
    const { data, error } = await supabase
      .from('expenses')
      .insert([{ ...expenseData, user_id: user.id }])
      .select()
      .single();
      
    if (!error && data) {
      set((state) => ({ expenses: [data, ...state.expenses] }));
    }
    return { data, error };
  },
  
  deleteExpense: async (id) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id);
    if (!error) {
      set((state) => ({ expenses: state.expenses.filter(e => e.id !== id) }));
    }
    return { error };
  }
}));

// Set up real-time subscription for expenses if user is logged in
let expenseSubscription = null;

useAuthStore.subscribe((state) => {
  if (state.user && !expenseSubscription) {
    expenseSubscription = supabase
      .channel('public:expenses')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'expenses',
        filter: `user_id=eq.${state.user.id}`
      }, (payload) => {
        // Just refetch entirely to keep it simple, or update state manually
        useExpenseStore.getState().fetchExpenses();
      })
      .subscribe();
      
    useExpenseStore.getState().fetchAllData();
  } else if (!state.user && expenseSubscription) {
    supabase.removeChannel(expenseSubscription);
    expenseSubscription = null;
    useExpenseStore.setState({ expenses: [], budgets: [], goals: [] });
  }
});
