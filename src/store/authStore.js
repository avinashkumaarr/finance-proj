import { create } from 'zustand';
import { supabase } from '../lib/supabase';

const FALLBACK_DEMO_PROFILE = {
  id: 'demo-user',
  full_name: 'Alex Rivera (Demo Pro)',
  username: 'alex_spendwise',
  email: 'alex.demo@spendwise.com',
  dob: '1998-05-14',
  gender: 'Non-binary',
  salary: 50000,
  savings: 15000,
  increment_pct: 25,
  target: '🏖️ Goa Vacation',
  target_amount: 50000,
  person_type: 'Strategic Saver',
  theme: 'light'
};

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: FALLBACK_DEMO_PROFILE,
  loading: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),

  loginAsDemo: (customProfile = {}) => {
    const demoUser = {
      id: 'demo-user',
      email: customProfile.email || 'alex.demo@spendwise.com',
      user_metadata: {
        full_name: customProfile.full_name || 'Alex Rivera (Demo Pro)'
      }
    };
    const demoProfile = {
      ...FALLBACK_DEMO_PROFILE,
      ...customProfile,
      id: 'demo-user'
    };
    set({ user: demoUser, profile: demoProfile, loading: false });
    if (demoProfile.theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  },

  fetchProfile: async (userId) => {
    if (userId === 'demo-user') {
      set({ loading: false });
      return;
    }
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (error || !data) {
        set({ profile: { ...FALLBACK_DEMO_PROFILE, id: userId }, loading: false });
      } else {
        set({ profile: data, loading: false });
      }
      
      const p = get().profile;
      if (p?.theme === 'dark') document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
    } catch {
      set({ profile: FALLBACK_DEMO_PROFILE, loading: false });
    }
  },

  updateProfileData: async (newFields) => {
    const { profile, user } = get();
    const updated = { ...profile, ...newFields };
    set({ profile: updated });
    if (user && user.id !== 'demo-user') {
      await supabase.from('profiles').update(newFields).eq('id', user.id);
    }
  },

  updateTheme: async (theme) => {
    const { profile, user } = get();
    set({ profile: { ...profile, theme } });
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    
    if (user && user.id !== 'demo-user') {
      await supabase.from('profiles').update({ theme }).eq('id', user.id);
    }
  },

  signOut: async () => {
    try { await supabase.auth.signOut(); } catch {}
    document.documentElement.classList.remove('dark');
    set({ user: null, profile: FALLBACK_DEMO_PROFILE });
  },
  
  setLoading: (loading) => set({ loading })
}));

supabase.auth.onAuthStateChange((event, session) => {
  const currentUser = useAuthStore.getState().user;
  if (currentUser?.id === 'demo-user' && !session?.user) {
    return;
  }
  useAuthStore.getState().setUser(session?.user || null);
  if (session?.user) {
    useAuthStore.getState().fetchProfile(session.user.id);
  } else {
    useAuthStore.getState().setProfile(FALLBACK_DEMO_PROFILE);
    useAuthStore.getState().setLoading(false);
  }
});
