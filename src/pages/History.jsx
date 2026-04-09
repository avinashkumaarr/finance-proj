import React, { useState } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import { format, parseISO } from 'date-fns';
import { ChevronLeft, ChevronRight, Download, Trash2 } from 'lucide-react';

export default function History() {
  const { expenses, deleteExpense } = useExpenses();
  const [page, setPage] = useState(1);
  const itemsPerPage = 20;

  const [filterCat, setFilterCat] = useState('All');
  const [filterTag, setFilterTag] = useState('All');

  const filteredExpenses = expenses.filter(e => {
    if (filterCat !== 'All' && e.category !== filterCat) return false;
    if (filterTag !== 'All' && e.tag !== filterTag) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredExpenses.length / itemsPerPage);
  const paginated = filteredExpenses.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Category,Purpose,Tag,Amount\n"
      + filteredExpenses.map(e => `${e.date},${e.category},${e.purpose || ''},${e.tag},${e.amount}`).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "spendwise_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const categories = ['All', ...new Set(expenses.map(e => e.category))];
  const tags = ['All', 'Need', 'Want', 'Saving'];

  return (
    <div className="pb-24 pt-6 px-4 md:px-8 max-w-5xl mx-auto space-y-6 animate-slide-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transaction History</h1>
          <p className="text-navy-500">{filteredExpenses.length} records found.</p>
        </div>
        <button onClick={handleExport} className="flex gap-2 items-center bg-navy-100 hover:bg-navy-200 dark:bg-navy-800 dark:hover:bg-navy-700 font-bold px-4 py-2 rounded-xl text-sm transition-colors">
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-4">
        <select value={filterCat} onChange={e => {setFilterCat(e.target.value); setPage(1);}} className="bg-white dark:bg-charcoal border border-navy-200 dark:border-navy-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
          {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>
        <select value={filterTag} onChange={e => {setFilterTag(e.target.value); setPage(1);}} className="bg-white dark:bg-charcoal border border-navy-200 dark:border-navy-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
          {tags.map(t => <option key={t} value={t}>{t === 'All' ? 'All Tags' : t}</option>)}
        </select>
      </div>

      <div className="bg-white dark:bg-charcoal rounded-2xl shadow-sm border border-navy-100 dark:border-navy-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-navy-50 dark:bg-navy-900/50 text-sm border-b border-navy-100 dark:border-navy-800">
                <th className="p-4 font-semibold w-1/4">Date</th>
                <th className="p-4 font-semibold w-1/4">Details</th>
                <th className="p-4 font-semibold w-1/6">Category</th>
                <th className="p-4 font-semibold w-1/6">Tag</th>
                <th className="p-4 font-semibold w-1/6 text-right">Amount</th>
                <th className="p-4 font-semibold w-12 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100 dark:divide-navy-800 text-sm">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-navy-400">No expenses found matching filters.</td>
                </tr>
              ) : (
                paginated.map(e => (
                  <tr key={e.id} className="hover:bg-navy-50/50 dark:hover:bg-navy-900/20 transition-colors">
                    <td className="p-4">{format(parseISO(e.date), 'MMM dd, yyyy')}</td>
                    <td className="p-4">
                      <p className="font-medium truncate max-w-[200px]">{e.purpose || '-'}</p>
                    </td>
                    <td className="p-4 font-medium">{e.category}</td>
                    <td className="p-4">
                       <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-navy-100 dark:bg-navy-800 rounded">{e.tag}</span>
                    </td>
                    <td className="p-4 font-bold text-right">₹{e.amount}</td>
                    <td className="p-4 text-center">
                      <button onClick={() => {if(confirm('Are you sure?')) deleteExpense(e.id)}} className="text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {totalPages > 1 && (
          <div className="p-4 border-t border-navy-100 dark:border-navy-800 flex justify-between items-center bg-navy-50/50 dark:bg-navy-900/30">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-xl hover:bg-white dark:hover:bg-charcoal disabled:opacity-50"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm font-medium">Page {page} of {totalPages}</span>
            <button 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-xl hover:bg-white dark:hover:bg-charcoal disabled:opacity-50"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
