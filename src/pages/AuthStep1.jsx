import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function AuthStep1() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    dob: '',
    gender: 'Male',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [checkingUsername, setCheckingUsername] = useState(false);

  const checkUsername = async (username) => {
    if (!username) return;
    setCheckingUsername(true);
    const { data } = await supabase.from('profiles').select('id').eq('username', username).single();
    if (data) {
      setUsernameError('Username already taken');
    } else {
      setUsernameError('');
    }
    setCheckingUsername(false);
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (usernameError) return;
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    // Pass data via router state
    navigate('/signup/step2', { state: { step1Data: formData } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-navy-50 dark:bg-charcoal">
      <div className="w-full max-w-md bg-white dark:bg-navy-900 p-8 rounded-3xl shadow-sm border border-navy-100 dark:border-navy-800">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold">Create Account</h2>
          <p className="text-navy-500 text-sm mt-1">Step 1 of 2: Basic Info</p>
        </div>

        {error && <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm mb-4">{error}</div>}

        <form onSubmit={handleNext} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input required type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input 
              required 
              type="text" 
              value={formData.username} 
              onBlur={() => checkUsername(formData.username)}
              onChange={e => setFormData({...formData, username: e.target.value.toLowerCase()})} 
              className={`w-full p-3 rounded-xl border ${usernameError ? 'border-red-500' : 'border-navy-200 dark:border-navy-700'} bg-transparent`} 
            />
            {checkingUsername && <p className="text-xs text-navy-400 mt-1">Checking...</p>}
            {usernameError && <p className="text-xs text-red-500 mt-1">{usernameError}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Date of Birth</label>
              <input required type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input required type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <input required type="password" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent" />
          </div>

          <button type="submit" disabled={checkingUsername || !!usernameError} className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold mt-2 disabled:opacity-50 transition-colors">
            Continue to Step 2
          </button>
        </form>
        <p className="text-center text-sm text-navy-500 mt-6">
          Already have an account? <Link to="/signin" className="text-emerald-500 font-bold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
