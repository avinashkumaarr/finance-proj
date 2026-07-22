import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ArrowRight, PieChart, ShieldCheck, Zap, Smartphone } from 'lucide-react';

export default function Landing() {
  const { user } = useAuthStore();

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="min-h-screen bg-navy-50 dark:bg-charcoal text-navy-900 dark:text-white flex flex-col">
      <header className="p-6 flex justify-between items-center">
        <div className="text-2xl font-black bg-gradient-to-r from-emerald-500 to-navy-500 bg-clip-text text-transparent">
          SpendWise
        </div>
        <div className="space-x-4">
          <Link to="/signin" className="text-sm font-semibold text-navy-600 dark:text-navy-300 hover:text-emerald-500">Sign In</Link>
          <Link to="/signup/step1" className="text-sm font-semibold bg-navy-900 text-white dark:bg-white dark:text-navy-900 px-4 py-2 rounded-xl">Sign Up</Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto py-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Master Your Money <br/> <span className="text-emerald-500">Effortlessly</span>
        </h1>
        <p className="text-lg md:text-xl text-navy-600 dark:text-navy-300 max-w-2xl mb-10">
          Smart spending, personalized insights, and AI-powered advice to help you reach your financial goals faster.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/signup/step1" className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:shadow-lg hover:-translate-y-1">
            Get Started <ArrowRight size={20} />
          </Link>
          <a href="/spendwise.apk" download className="flex items-center gap-2 bg-white dark:bg-navy-800 text-navy-900 dark:text-white border-2 border-navy-200 dark:border-navy-700 hover:border-emerald-500 px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:shadow-lg hover:-translate-y-1">
            <Smartphone size={20} className="text-emerald-500" /> Download APK
          </a>
        </div>
        
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white dark:bg-navy-900/40 rounded-2xl shadow-sm text-left border border-navy-100 dark:border-navy-800">
            <PieChart className="text-emerald-500 mb-4" size={32} />
            <h3 className="text-lg font-bold mb-2">Smart Budgets</h3>
            <p className="text-navy-600 dark:text-navy-400 text-sm">Set limits per category and get warned before you overspend.</p>
          </div>
          <div className="p-6 bg-white dark:bg-navy-900/40 rounded-2xl shadow-sm text-left border border-navy-100 dark:border-navy-800">
            <Zap className="text-amber-500 mb-4" size={32} />
            <h3 className="text-lg font-bold mb-2">AI Insights</h3>
            <p className="text-navy-600 dark:text-navy-400 text-sm">Llama-3 powered personalized financial suggestions based on your habits.</p>
          </div>
          <div className="p-6 bg-white dark:bg-navy-900/40 rounded-2xl shadow-sm text-left border border-navy-100 dark:border-navy-800">
            <ShieldCheck className="text-blue-500 mb-4" size={32} />
            <h3 className="text-lg font-bold mb-2">Secure & Private</h3>
            <p className="text-navy-600 dark:text-navy-400 text-sm">Your data is secured with Supabase RLS policies.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
