import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Home, LayoutDashboard, PlusCircle, Lightbulb, PieChart, History, Settings, LogOut } from 'lucide-react';
import { useBudgets } from '../hooks/useBudgets';
import { useExpenses } from '../hooks/useExpenses';

export default function Navbar() {
  const { user, signOut } = useAuthStore();
  const location = useLocation();
  const { budgets } = useBudgets();
  const { currentMonthExpenses } = useExpenses();

  if (!user) return null;

  const getCategorySpend = (category) => {
    return currentMonthExpenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + Number(e.amount), 0);
  };

  const hasBudgetAlert = budgets.some((b) => {
    const spent = getCategorySpend(b.category);
    return spent >= Number(b.monthly_limit) * 0.8;
  });

  const navLinks = [
    { name: 'Home', path: '/home', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Add', path: '/add-expense', icon: PlusCircle },
    { name: 'Insights', path: '/insights', icon: Lightbulb },
    { name: 'Budget', path: '/budget-goal', icon: PieChart, alert: hasBudgetAlert },
    { name: 'History', path: '/history', icon: History },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex nav-blur sticky top-0 z-50 h-[60px] items-center px-6 justify-between">
        <Link to="/home" className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-navy-500 bg-clip-text text-transparent">
          SpendWise
        </Link>
        <div className="flex gap-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative flex items-center gap-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-emerald-500' : 'text-navy-600 dark:text-navy-300 hover:text-emerald-400'
                }`}
              >
                <Icon size={18} />
                {link.name}
                {link.alert && (
                  <span className="absolute -top-1 -right-2 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                  </span>
                )}
              </Link>
            );
          })}
        </div>
        <button onClick={signOut} className="text-navy-600 dark:text-navy-300 hover:text-red-500 transition-colors">
          <LogOut size={20} />
        </button>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 nav-blur h-[65px] flex items-center justify-around px-2 pb-safe">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`relative flex flex-col items-center gap-1 p-2 ${
                isActive ? 'text-emerald-500' : 'text-navy-600 dark:text-navy-300'
              }`}
            >
              <Icon size={22} className={isActive ? 'stroke-[2.5px]' : ''} />
              <span className="text-[10px] font-medium">{link.name}</span>
              {link.alert && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-amber-500 border border-white dark:border-charcoal"></span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
