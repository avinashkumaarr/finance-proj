import React, { useState } from 'react';
import { Home, Lightbulb, ShoppingBag, Film, Car, Smartphone, Plus, CreditCard } from 'lucide-react';
import clsx from 'clsx';

const DEFAULT_CATEGORIES = [
  { name: 'Rent', icon: Home },
  { name: 'Utility', icon: Lightbulb },
  { name: 'Grocery', icon: ShoppingBag },
  { name: 'Transport', icon: Car },
  { name: 'Shopping', icon: Smartphone },
  { name: 'Entertainment', icon: Film },
  { name: 'EMI', icon: CreditCard },
  { name: 'Others', icon: Plus }
];

export default function CategoryPicker({ selected, onChange }) {
  const [customOpen, setCustomOpen] = useState(false);
  const [customCategory, setCustomCategory] = useState('');

  const handleSelect = (catName) => {
    if (catName === 'Others') {
      setCustomOpen(true);
    } else {
      onChange(catName);
      setCustomOpen(false);
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (customCategory.trim()) {
      onChange(customCategory.trim());
      setCustomOpen(false);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-2">Category</label>
      <div className="grid grid-cols-4 gap-2 mb-2">
        {DEFAULT_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selected === cat.name || (selected && cat.name === 'Others' && !DEFAULT_CATEGORIES.some(c => c.name === selected));
          
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => handleSelect(cat.name)}
              className={clsx(
                'flex flex-col items-center justify-center p-3 rounded-xl border transition-all',
                isSelected
                  ? 'bg-emerald-500 border-emerald-600 text-white'
                  : 'bg-white dark:bg-charcoal border-navy-100 dark:border-navy-700 text-navy-600 dark:text-navy-300 hover:border-emerald-400'
              )}
            >
              <Icon size={20} className="mb-1" />
              <span className="text-[10px] font-medium leading-tight text-center">{cat.name}</span>
            </button>
          );
        })}
      </div>
      
      {customOpen && (
        <form onSubmit={handleCustomSubmit} className="flex gap-2 animate-slide-up mt-3">
          <input
            type="text"
            placeholder="Type custom category..."
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            className="flex-1 bg-white dark:bg-charcoal border-navy-200 dark:border-navy-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            autoFocus
          />
          <button type="submit" className="bg-navy-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Done
          </button>
        </form>
      )}
      
      {selected && !DEFAULT_CATEGORIES.some(c => c.name === selected) && !customOpen && (
        <div className="mt-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium tracking-wide flex items-center gap-1">
          Custom: {selected}
        </div>
      )}
    </div>
  );
}
