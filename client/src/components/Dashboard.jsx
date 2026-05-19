import React from 'react';
import { ArrowUpRight, ArrowDownRight, IndianRupee, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const EXPENSE_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#ec4899', '#8b5cf6', '#6366f1', '#64748b'];
const INCOME_COLORS = ['#10b981', '#2563eb', '#eab308', '#8b5cf6', '#06b6d4', '#d946ef', '#15803d'];

const Dashboard = ({ stats, isLoading }) => {
  if (isLoading) {
    return (
      <div className="dashboard-grid animate-pulse">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="stat-card" style={{ height: '110px' }}></div>
        ))}
      </div>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const hasExpenses = stats?.expenseCategoryData && stats.expenseCategoryData.length > 0;
  const hasIncome = stats?.incomeCategoryData && stats.incomeCategoryData.length > 0;

  return (
    <div className="animate-fade-in">
      <div className="dashboard-grid">
        <div className="stat-card stat-balance">
          <div className="stat-title">Current Balance</div>
          <div className="stat-value" title={formatCurrency(stats?.balance)}>{formatCurrency(stats?.balance)}</div>
          <IndianRupee className="absolute right-4 top-4 opacity-20" size={48} />
        </div>
        
        <div className="stat-card stat-income">
          <div className="stat-title">Total Income</div>
          <div className="stat-value text-success" title={formatCurrency(stats?.totalIncome)}>{formatCurrency(stats?.totalIncome)}</div>
          <ArrowUpRight className="absolute right-4 top-4 opacity-20 text-success" size={48} />
        </div>
        
        <div className="stat-card stat-expense">
          <div className="stat-title">Total Expense</div>
          <div className="stat-value text-danger" title={formatCurrency(stats?.totalExpense)}>{formatCurrency(stats?.totalExpense)}</div>
          <ArrowDownRight className="absolute right-4 top-4 opacity-20 text-danger" size={48} />
        </div>
        
        <div className="stat-card stat-total">
          <div className="stat-title">Total Transactions</div>
          <div className="stat-value" title={`${stats?.totalTransactions || 0} Transactions`}>{stats?.totalTransactions || 0}</div>
          <Activity className="absolute right-4 top-4 opacity-20" size={48} />
        </div>
      </div>

      {(hasExpenses || hasIncome) && (
        <div className="charts-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
          
          {/* Expenses Chart */}
          {hasExpenses && (
            <div className="card p-6" style={{ backgroundColor: 'var(--card-bg)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
              <h3 className="text-xl font-bold mb-4 text-center">Expenses by Category</h3>
              <div style={{ width: '100%', height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.expenseCategoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {stats.expenseCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={EXPENSE_COLORS[index % EXPENSE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', borderRadius: '0.5rem', color: 'var(--text-primary)' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Income Chart */}
          {hasIncome && (
            <div className="card p-6" style={{ backgroundColor: 'var(--card-bg)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
              <h3 className="text-xl font-bold mb-4 text-center">Income by Category</h3>
              <div style={{ width: '100%', height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.incomeCategoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {stats.incomeCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={INCOME_COLORS[index % INCOME_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', borderRadius: '0.5rem', color: 'var(--text-primary)' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
