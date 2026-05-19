import React, { useState, useEffect } from 'react';
import { Wallet, Sun, Moon, LayoutDashboard, List } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'light') {
      setIsDark(false);
      document.body.classList.add('light-mode');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
    setIsDark(!isDark);
  };

  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
          <Wallet size={28} color="#3b82f6" />
          <span>Mini Expense Tracker</span>
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/" style={{ textDecoration: 'none', color: location.pathname === '/' ? 'var(--primary-color)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: location.pathname === '/' ? '600' : '400' }}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link to="/transactions" style={{ textDecoration: 'none', color: location.pathname === '/transactions' ? 'var(--primary-color)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: location.pathname === '/transactions' ? '600' : '400' }}>
              <List size={18} /> Transactions
            </Link>
          </div>

          <button onClick={toggleTheme} className="action-btn" title="Toggle Theme" style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '50%' }}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
