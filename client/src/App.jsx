import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import FilterBar from './components/FilterBar';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

import * as api from './api/transactionApi';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: ''
  });

  // Fetch Stats
  const fetchStats = async () => {
    try {
      setIsStatsLoading(true);
      const data = await api.getStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    } finally {
      setIsStatsLoading(false);
    }
  };

  // Fetch Transactions based on filters
  const fetchTransactions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await api.getTransactions(filters, page, 5); // 5 items per page for better visibility of pagination
      setTransactions(data.transactions || data); // fallback to raw array if backend is not updated
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err);
      toast.error('Failed to load transactions');
    } finally {
      setIsLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchStats();
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filters]);

  // Debounce search and fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTransactions();
    }, 500);
    return () => clearTimeout(timer);
  }, [fetchTransactions]);

  const handleClearFilters = () => {
    setFilters({ search: '', type: 'all', category: '' });
  };

  const handleOpenAddModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleSubmitTransaction = async (formData) => {
    try {
      if (editingTransaction) {
        await api.updateTransaction(editingTransaction._id, formData);
        toast.success('Transaction updated successfully!');
      } else {
        await api.createTransaction(formData);
        toast.success('Transaction added successfully!');
      }
      handleCloseModal();
      fetchTransactions();
      fetchStats();
    } catch (err) {
      toast.error(err);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await api.deleteTransaction(id);
        toast.success('Transaction deleted!');
        fetchTransactions();
        fetchStats();
      } catch (err) {
        toast.error(err);
      }
    }
  };

  return (
    <div className="app-container min-h-screen pb-20">
      <Navbar />
      
      <main className="main-content container mx-auto px-4 mt-8" style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem' }}>
        <Routes>
          {/* Dashboard Page */}
          <Route path="/" element={
            <section className="mb-10 animate-fade-in">
              <div className="flex justify-between items-center mb-6" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="text-2xl font-bold">Overview</h2>
                <button onClick={handleOpenAddModal} className="btn btn-primary flex items-center gap-2">
                  <Plus size={20} /> Add Transaction
                </button>
              </div>
              
              {stats && stats.totalExpense > stats.totalIncome && (
                <div className="animate-fade-in" style={{ backgroundColor: 'var(--danger-bg)', color: 'var(--danger-color)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem', border: '1px solid var(--danger-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <strong>⚠️ Warning:</strong> You have spent more than you earned!
                </div>
              )}
              <Dashboard stats={stats} isLoading={isStatsLoading} />
            </section>
          } />

          {/* Transactions Page */}
          <Route path="/transactions" element={
            <section className="animate-fade-in">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
                <h2 className="text-2xl font-bold">All Transactions</h2>
                <FilterBar filters={filters} setFilters={setFilters} onClear={handleClearFilters} />
              </div>

              {error ? (
                <ErrorMessage message={error} onRetry={fetchTransactions} />
              ) : isLoading ? (
                <Loader />
              ) : (
                <div className="card p-0 overflow-hidden" style={{ padding: 0, borderRadius: '1rem', border: '1px solid var(--border-color)', background: 'var(--card-bg)' }}>
                  <TransactionList 
                    transactions={transactions} 
                    onEdit={handleOpenEditModal} 
                    onDelete={handleDeleteTransaction} 
                  />
                  
                  {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
                      <button 
                        disabled={page === 1} 
                        onClick={() => setPage(p => p - 1)}
                        className="btn btn-outline"
                        style={{ opacity: page === 1 ? 0.5 : 1, cursor: page === 1 ? 'not-allowed' : 'pointer' }}
                      >Previous</button>
                      <span style={{ display: 'flex', alignItems: 'center' }}>Page {page} of {totalPages}</span>
                      <button 
                        disabled={page === totalPages} 
                        onClick={() => setPage(p => p + 1)}
                        className="btn btn-outline"
                        style={{ opacity: page === totalPages ? 0.5 : 1, cursor: page === totalPages ? 'not-allowed' : 'pointer' }}
                      >Next</button>
                    </div>
                  )}
                </div>
              )}
            </section>
          } />
        </Routes>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <TransactionForm 
          transaction={editingTransaction}
          onSubmit={handleSubmitTransaction}
          onClose={handleCloseModal}
        />
      )}
      
      {/* Mobile Floating Action Button */}
      <button 
        onClick={handleOpenAddModal} 
        className="fab"
        title="Add Transaction"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}

export default App;
