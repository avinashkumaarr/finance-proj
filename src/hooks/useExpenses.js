import { useExpenseStore } from '../store/expenseStore';
import { useMemo } from 'react';
import { isSameMonth, parseISO } from 'date-fns';

export function useExpenses() {
  const { expenses = [], loading, addExpense, deleteExpense } = useExpenseStore();

  const safeExpenses = Array.isArray(expenses) ? expenses : [];

  const currentMonthExpenses = useMemo(() => {
    const now = new Date();
    return safeExpenses.filter(e => {
      try {
        if (!e || !e.date) return false;
        return isSameMonth(parseISO(e.date), now);
      } catch {
        return false;
      }
    });
  }, [safeExpenses]);

  const totalCurrentMonthSelected = useMemo(() => {
    return currentMonthExpenses.reduce((acc, curr) => acc + (Number(curr?.amount) || 0), 0);
  }, [currentMonthExpenses]);

  return {
    expenses: safeExpenses,
    currentMonthExpenses,
    totalCurrentMonthSelected,
    loading,
    addExpense,
    deleteExpense
  };
}
