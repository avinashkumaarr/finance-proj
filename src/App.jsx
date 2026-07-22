import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import AuthStep1 from './pages/AuthStep1';
import AuthStep2 from './pages/AuthStep2';
import SignIn from './pages/SignIn';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Insights from './pages/Insights';
import BudgetGoal from './pages/BudgetGoal';
import History from './pages/History';
import Settings from './pages/Settings';
import { ErrorBoundary } from './components/ErrorBoundary';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuthStore();
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/" replace />;
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-60px)] bg-navy-50 dark:bg-charcoal text-navy-900 dark:text-white pb-16 md:pb-0">
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>
    </>
  );
};

export default function App() {
  const { loading, user } = useAuthStore();

  React.useEffect(() => {
    if (!user) {
      document.documentElement.classList.remove('dark');
    }
  }, [user]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-navy-50 dark:bg-charcoal text-navy-900 dark:text-white font-bold text-2xl">SpendWise...</div>;
  }

  return (
    <Router>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signup/step1" element={<AuthStep1 />} />
          <Route path="/signup/step2" element={<AuthStep2 />} />
          <Route path="/signin" element={<SignIn />} />
          
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/add-expense" element={<ProtectedRoute><AddExpense /></ProtectedRoute>} />
          <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
          <Route path="/budget-goal" element={<ProtectedRoute><BudgetGoal /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

