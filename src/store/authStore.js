import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export const useAuthStore = create((set) => ({
  user: null,
  profile: null,
  loading: true,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),

  fetchProfile: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (error) throw error;
      set({ profile: data, loading: false });
      
      // Handle theme
      if (data?.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      set({ loading: false });
    }
  },

  updateTheme: async (theme) => {
    const { profile, user } = useAuthStore.getState();
    if (!user) return;
    
    set({ profile: { ...profile, theme } });
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    await supabase.from('profiles').update({ theme }).eq('id', user.id);
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, profile: null });
  },
  
  setLoading: (loading) => set({ loading })
}));

// Initialize auth state
supabase.auth.onAuthStateChange((event, session) => {
  useAuthStore.getState().setUser(session?.user || null);
  if (session?.user) {
    useAuthStore.getState().fetchProfile(session.user.id);
  } else {
    useAuthStore.getState().setProfile(null);
    useAuthStore.getState().setLoading(false);
  }
});
