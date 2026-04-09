import React, { useRef } from 'react';
import { Camera } from 'lucide-react';
import PersonTypeBadge from './PersonTypeBadge';

export default function ShareCard({ profile, savingsRate, healthScore }) {
  const cardRef = useRef(null);

  // In a real app, we'd use html2canvas to save the ref as an image.
  // We'll leave it as a styled DOM element with a neat click action

  const handleShare = () => {
    alert("Share functionality would bundle this card into an image and call navigator.share()");
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div 
        ref={cardRef} 
        className="aspect-[4/5] p-8 rounded-3xl relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-charcoal text-white shadow-xl flex flex-col justify-between"
      >
        {/* Background Accents */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl"></div>

        <div>
          <h2 className="text-3xl font-bold tracking-tighter mb-1">SpendWise</h2>
          <p className="text-navy-300 font-medium">Financial Health Check</p>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm text-navy-300 mb-1">Financial Persona</p>
            <PersonTypeBadge type={profile?.person_type || 'Unknown'} className="inline-block text-sm px-4 py-1.5 bg-white/10 text-white border-white/20" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-2xl bg-white/5 border-white/10">
              <p className="text-xs text-navy-300 mb-1">Saving Rate</p>
              <p className="text-2xl font-bold text-emerald-400">{savingsRate}%</p>
            </div>
            <div className="glass p-4 rounded-2xl bg-white/5 border-white/10">
              <p className="text-xs text-navy-300 mb-1">Health Score</p>
              <p className="text-2xl font-bold text-amber-400">{healthScore}/10</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs font-semibold text-navy-300 tracking-wider">@{profile?.username || 'user'}</p>
          <div className="flex items-center gap-1 opacity-50">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white"></div>
          </div>
        </div>
      </div>
      
      <button 
        onClick={handleShare}
        className="w-full mt-4 py-3 bg-navy-100 hover:bg-navy-200 dark:bg-navy-800 dark:hover:bg-navy-700 text-navy-900 dark:text-white rounded-xl font-bold flex flex-center items-center justify-center gap-2 transition-colors"
      >
        <Camera size={18} /> Share Your Score
      </button>
    </div>
  );
}
