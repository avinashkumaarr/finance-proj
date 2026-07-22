import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { useAuthStore } from './authStore';

const CONSTANT_DEMO_EXPENSES = [
  { id: 'demo-1', amount: 15000, category: 'Rent', purpose: 'Monthly Apartment Rent', tag: 'Need', date: new Date().toISOString() },
  { id: 'demo-2', amount: 3200, category: 'Grocery', purpose: 'Supermarket Provisions & Veggies', tag: 'Need', date: new Date().toISOString() },
  { id: 'demo-3', amount: 4500, category: 'EMI', purpose: 'Laptop No-Cost EMI Installment', tag: 'Need', date: new Date().toISOString() },
  { id: 'demo-4', amount: 1800, category: 'Utility', purpose: 'Electricity & Fiber Wifi Bill', tag: 'Need', date: new Date().toISOString() },
  { id: 'demo-5', amount: 2400, category: 'Shopping', purpose: 'Summer Collection Casual Wear', tag: 'Want', date: new Date().toISOString() },
  { id: 'demo-6', amount: 1200, category: 'Entertainment', purpose: 'Weekend IMAX Movie & Snacks', tag: 'Want', date: new Date().toISOString() },
  { id: 'demo-7', amount: 840, category: 'Transport', purpose: 'Uber Rides & Metro Card Recharge', tag: 'Need', date: new Date().toISOString() },
  { id: 'demo-8', amount: 5000, category: 'Others', purpose: 'Mutual Fund SIP Transfer', tag: 'Saving', date: new Date().toISOString() },
  { id: 'demo-9', amount: 1500, category: 'Others', purpose: 'Goa Vacation Vault Deposit', tag: 'Saving', date: new Date().toISOString() },
  { id: 'demo-10', amount: 950, category: 'Shopping', purpose: 'Amazon Ergonomic Accessories', tag: 'Want', date: new Date().toISOString() },
];

export const useExpenseStore = create((set, get) => ({
  expenses: CONSTANT_DEMO_EXPENSES,
  budgets: [
    { id: 'b-1', category: 'Rent', monthly_limit: 16000 },
    { id: 'b-2', category: 'Grocery', monthly_limit: 5000 },
    { id: 'b-3', category: 'Shopping', monthly_limit: 3000 },
    { id: 'b-4', category: 'Entertainment', monthly_limit: 2000 },
  ],
  goals: [
    { id: 'g-1', name: '🏖️ Goa Vacation', target_amount: 50000, current_amount: 32000 },
    { id: 'g-2', name: '🚨 Emergency Vault', target_amount: 100000, current_amount: 85000 }
  ],
  loading: false,

  fetchExpenses: async () => {
    const user = useAuthStore.getState().user;
    if (!user || user.id === 'demo-user') {
      set({ loading: false });
      return;
    }
    set({ loading: true });
    
    try {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });
        
      if (error || !data || data.length === 0) {
        set({ expenses: CONSTANT_DEMO_EXPENSES });
      } else {
        set({ expenses: data });
      }
    } catch {
      set({ expenses: CONSTANT_DEMO_EXPENSES });
    } finally {
      set({ loading: false });
    }
  },

  fetchBudgets: async () => {
    const user = useAuthStore.getState().user;
    if (!user || user.id === 'demo-user') return;
    
    try {
      const { data, error } = await supabase
        .from('budgets')
        .select('*')
        .eq('user_id', user.id);
        
      if (!error && data) {
        set({ budgets: data });
      }
    } catch {}
  },

  fetchGoals: async () => {
    const user = useAuthStore.getState().user;
    if (!user || user.id === 'demo-user') return;
    
    try {
      const { data, error } = await supabase
        .from('goals')
        .select('*')
        .eq('user_id', user.id);
        
      if (!error && data) {
        set({ goals: data });
      }
    } catch {}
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
    
    if (user.id === 'demo-user') {
      const newItem = {
        id: 'demo-' + Date.now(),
        ...expenseData,
        date: new Date().toISOString()
      };
      set((state) => ({ expenses: [newItem, ...state.expenses] }));
      return { data: newItem, error: null };
    }

    try {
      const { data, error } = await supabase
        .from('expenses')
        .insert([{ ...expenseData, user_id: user.id }])
        .select()
        .single();
        
      if (!error && data) {
        set((state) => ({ expenses: [data, ...state.expenses] }));
      }
      return { data, error };
    } catch (err) {
      const newItem = {
        id: 'demo-' + Date.now(),
        ...expenseData,
        date: new Date().toISOString()
      };
      set((state) => ({ expenses: [newItem, ...state.expenses] }));
      return { data: newItem, error: null };
    }
  },
  
  deleteExpense: async (id) => {
    const user = useAuthStore.getState().user;
    if (user && user.id === 'demo-user') {
      set((state) => ({ expenses: state.expenses.filter(e => e.id !== id) }));
      return { error: null };
    }

    try {
      const { error } = await supabase.from('expenses').delete().eq('id', id);
      if (!error) {
        set((state) => ({ expenses: state.expenses.filter(e => e.id !== id) }));
      }
      return { error };
    } catch (err) {
      set((state) => ({ expenses: state.expenses.filter(e => e.id !== id) }));
      return { error: null };
    }
  }
}));

// Set up real-time subscription for expenses if user is logged in
let expenseSubscription = null;

useAuthStore.subscribe((state) => {
  if (state.user && state.user.id === 'demo-user') {
    useExpenseStore.getState().fetchAllData();
    return;
  }
  if (state.user && !expenseSubscription) {
    try {
      expenseSubscription = supabase
        .channel('public:expenses')
        .on('postgres_changes', { 
          event: '*', 
          schema: 'public', 
          table: 'expenses',
          filter: `user_id=eq.${state.user.id}`
        }, (payload) => {
          useExpenseStore.getState().fetchExpenses();
        })
        .subscribe();
    } catch {}
      
    useExpenseStore.getState().fetchAllData();
  } else if (!state.user && expenseSubscription) {
    try {
      supabase.removeChannel(expenseSubscription);
    } catch {}
    expenseSubscription = null;
    useExpenseStore.setState({ expenses: CONSTANT_DEMO_EXPENSES });
  }
});
