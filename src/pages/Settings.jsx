import React, { useState } from 'react';
import { useProfile } from '../hooks/useProfile';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../lib/supabase';
import ShareCard from '../components/ShareCard';
import { Moon, Sun } from 'lucide-react';

export default function Settings() {
  const { profile, updateTheme } = useProfile();
  const { signOut } = useAuthStore();
  const [username, setUsername] = useState(profile?.username || '');
  const [savingUsername, setSavingUsername] = useState(false);
  const [msg, setMsg] = useState('');

  const handleUpdateUsername = async () => {
    if (!username || username === profile?.username) return;
    setSavingUsername(true);
    setMsg('');
    
    // Check unique
    const { data } = await supabase.from('profiles').select('id').eq('username', username).single();
    if (data && data.id !== profile.id) {
      setMsg('Username taken');
    } else {
      await supabase.from('profiles').update({ username }).eq('id', profile.id);
      setMsg('Username updated successfully');
    }
    setSavingUsername(false);
  };
  
  const handleSignOut = () => {
    signOut();
  };

  const isDark = profile?.theme === 'dark';

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-5xl mx-auto space-y-8 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-navy-500">Preferences and Account Info.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
            <h3 className="font-bold mb-4">Appearance</h3>
            <div className="flex items-center justify-between p-4 bg-navy-50 dark:bg-navy-900/50 rounded-xl">
              <span className="font-medium flex items-center gap-2">Theme Preference</span>
              <button 
                onClick={() => updateTheme(isDark ? 'light' : 'dark')} 
                className="flex items-center gap-2 bg-white dark:bg-charcoal px-4 py-2 rounded-lg shadow-sm font-semibold border border-navy-200 dark:border-navy-700"
              >
                {isDark ? <Sun size={18} className="text-amber-500"/> : <Moon size={18} className="text-navy-500"/>}
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
            <h3 className="font-bold mb-4">Profile</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="text" disabled value={profile?.email || ''} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-navy-50 dark:bg-navy-900 opacity-70 cursor-not-allowed" />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Username</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={username} 
                  onChange={e => setUsername(e.target.value.toLowerCase())} 
                  className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" 
                />
                <button 
                  onClick={handleUpdateUsername}
                  disabled={savingUsername || username === profile?.username}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold disabled:opacity-50"
                >
                  Save
                </button>
              </div>
              {msg && <p className={`mt-2 text-sm ${msg.includes('success') ? 'text-emerald-500' : 'text-red-500'}`}>{msg}</p>}
            </div>
            
            <button onClick={handleSignOut} className="w-full py-3 mt-6 border border-red-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-bold transition-colors">
              Sign Out
            </button>
          </div>
        </section>

        <section>
          <div className="bg-white/50 dark:bg-charcoal/50 p-6 rounded-2xl border border-dashed border-navy-300 dark:border-navy-700 flex justify-center">
            <ShareCard profile={profile} savingsRate={profile?.increment_pct || 20} healthScore={8.5} />
          </div>
        </section>
      </div>
    </div>
  );
}
