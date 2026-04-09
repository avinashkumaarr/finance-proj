import { useExpenseStore } from '../store/expenseStore';
import { useMemo } from 'react';
import { isSameMonth, parseISO } from 'date-fns';

export function useExpenses() {
  const { expenses, loading, addExpense, deleteExpense } = useExpenseStore();

  const currentMonthExpenses = useMemo(() => {
    const now = new Date();
    return expenses.filter(e => isSameMonth(parseISO(e.date), now));
  }, [expenses]);

  const totalCurrentMonthSelected = useMemo(() => {
    return currentMonthExpenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  }, [currentMonthExpenses]);

  return {
    expenses,
    currentMonthExpenses,
    totalCurrentMonthSelected,
    loading,
    addExpense,
    deleteExpense
  };
}
