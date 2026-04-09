import React, { useState } from 'react';
import CategoryPicker from './CategoryPicker';
import { useExpenses } from '../hooks/useExpenses';
import { useNavigate } from 'react-router-dom';

export default function ExpenseForm() {
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('Need');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');
  
  const { addExpense, loading } = useExpenses();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !category || !purpose || !date) {
      setError('Please fill all required fields');
      return;
    }
    
    setError('');
    const res = await addExpense({
      amount: Number(amount),
      purpose,
      category,
      tag,
      date
    });
    
    if (res.error) {
      setError(res.error.message);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white dark:bg-charcoal p-6 rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800">
      {error && <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
      
      <div>
        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1">Amount (₹)</label>
        <input 
          type="number" 
          step="0.01"
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          className="w-full text-2xl p-3 border-b-2 border-navy-200 dark:border-navy-700 bg-transparent focus:outline-none focus:border-emerald-500 transition-colors"
          placeholder="0.00"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1">Purpose / Note</label>
        <textarea 
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          rows="2"
          className="w-full p-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-navy-50/50 dark:bg-navy-900/20 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="What did you spend on?"
        />
      </div>

      <CategoryPicker selected={category} onChange={setCategory} />

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1">Tag</label>
          <div className="flex bg-navy-50 dark:bg-navy-900/50 rounded-xl p-1 gap-1">
            {['Need', 'Want', 'Saving'].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={`flex-1 py-1.5 text-sm font-medium rounded-lg transition-colors ${tag === t ? 'bg-white dark:bg-charcoal shadow-sm text-navy-900 dark:text-white' : 'text-navy-500 dark:text-navy-400'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1">Date</label>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-navy-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full py-3 mt-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-colors disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Add Expense'}
      </button>
    </form>
  );
}
