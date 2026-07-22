import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../lib/supabase';
import ShareCard from '../components/ShareCard';
import { Moon, Sun, UserCheck, ShieldAlert, Sparkles, Save, Edit3 } from 'lucide-react';

export default function Settings() {
  const { profile, updateTheme, updateProfileData, signOut } = useAuthStore();
  const [username, setUsername] = useState(profile?.username || '');
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [salary, setSalary] = useState(profile?.salary || 50000);
  const [targetName, setTargetName] = useState(profile?.target || '🏖️ Goa Vacation');
  const [targetAmt, setTargetAmt] = useState(profile?.target_amount || 50000);
  
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSaveAll = async () => {
    setSaving(true);
    setMsg('');
    
    // Uniqueness query for username
    if (username !== profile?.username) {
      const { data } = await supabase.from('profiles').select('id').eq('username', username).single();
      if (data && data.id !== profile?.id) {
        setMsg('⚠️ Username is already taken by another user.');
        setSaving(false);
        return;
      }
    }

    await updateProfileData({
      username: username.toLowerCase(),
      full_name: fullName,
      salary: Number(salary),
      target: targetName,
      target_amount: Number(targetAmt)
    });

    setMsg('✅ Profile & Financial Info updated successfully!');
    setSaving(false);
  };

  const handlePersonaSwitch = async (type) => {
    await updateProfileData({ person_type: type });
    setMsg(`🔄 Switched to Demo Mode: ${type}`);
  };

  const isDark = profile?.theme === 'dark';

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-5xl mx-auto space-y-8 animate-slide-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Account & Settings</h1>
          <p className="text-navy-500">Manage preferences, edit financial info, and simulate demo personas.</p>
        </div>
        <button 
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>

      {msg && (
        <div className={`p-4 rounded-xl font-semibold border ${msg.includes('⚠️') ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-emerald-50 text-emerald-800 border-emerald-300'}`}>
          {msg}
        </div>
      )}

      {/* Demo Persona Simulation Switcher (Pro vs Non-Pro) */}
      <div className="bg-gradient-to-r from-navy-900 to-charcoal p-6 rounded-2xl text-white shadow-lg border border-navy-700 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="text-amber-400" size={22} />
            <h3 className="text-lg font-bold">SpendWise Demo Persona Switcher (Pro Simulation)</h3>
          </div>
          <span className="text-xs bg-amber-400 text-charcoal font-black px-2.5 py-1 rounded-full uppercase">Live Simulation</span>
        </div>
        <p className="text-sm text-navy-200">
          Switch your behavioral classification to instantly test different AI risk advisories and UI states:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <button 
            onClick={() => handlePersonaSwitch('Strategic Saver')}
            className={`p-3 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${profile?.person_type === 'Strategic Saver' ? 'bg-emerald-500 text-white border-white ring-2 ring-emerald-300' : 'bg-white/10 text-navy-100 border-white/20 hover:bg-white/20'}`}
          >
            <span>🟢 Strategic Saver (Pro)</span>
            {profile?.person_type === 'Strategic Saver' && <UserCheck size={18} />}
          </button>
          <button 
            onClick={() => handlePersonaSwitch('Mindful Spender')}
            className={`p-3 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${profile?.person_type === 'Mindful Spender' ? 'bg-amber-500 text-charcoal border-white ring-2 ring-amber-300' : 'bg-white/10 text-navy-100 border-white/20 hover:bg-white/20'}`}
          >
            <span>🟡 Mindful Spender</span>
            {profile?.person_type === 'Mindful Spender' && <UserCheck size={18} />}
          </button>
          <button 
            onClick={() => handlePersonaSwitch('Impulsive Spender')}
            className={`p-3 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${profile?.person_type === 'Impulsive Spender' ? 'bg-red-500 text-white border-white ring-2 ring-red-300' : 'bg-white/10 text-navy-100 border-white/20 hover:bg-white/20'}`}
          >
            <span>🔴 Impulsive (Alert Trigger)</span>
            {profile?.person_type === 'Impulsive Spender' && <ShieldAlert size={18} />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          {/* Editable Personal & Financial Info */}
          <div className="bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800 space-y-4">
            <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-3 border-navy-100 dark:border-navy-800">
              <Edit3 size={18} className="text-emerald-500" />
              Editable Financial Profile
            </h3>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Full Name</label>
              <input 
                type="text" 
                value={fullName} 
                onChange={e => setFullName(e.target.value)} 
                className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent font-medium" 
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Username (@unique)</label>
              <input 
                type="text" 
                value={username} 
                onChange={e => setUsername(e.target.value.toLowerCase())} 
                className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent font-medium" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Monthly Salary (₹)</label>
                <input 
                  type="number" 
                  value={salary} 
                  onChange={e => setSalary(e.target.value)} 
                  className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent font-bold text-emerald-600 dark:text-emerald-400" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Target Amount (₹)</label>
                <input 
                  type="number" 
                  value={targetAmt} 
                  onChange={e => setTargetAmt(e.target.value)} 
                  className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent font-bold text-navy-800 dark:text-white" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Financial Target Goal Name</label>
              <input 
                type="text" 
                value={targetName} 
                onChange={e => setTargetName(e.target.value)} 
                className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent font-medium" 
              />
            </div>
          </div>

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
            
            <button onClick={signOut} className="w-full py-3 mt-6 border border-red-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-bold transition-colors">
              Sign Out
            </button>
          </div>
        </section>

        <section>
          <div className="bg-white/50 dark:bg-charcoal/50 p-6 rounded-2xl border border-dashed border-navy-300 dark:border-navy-700 flex justify-center">
            <ShareCard profile={profile} savingsRate={profile?.increment_pct || 25} healthScore={profile?.person_type === 'Strategic Saver' ? 9.2 : 7.8} />
          </div>
        </section>
      </div>
    </div>
  );
}
