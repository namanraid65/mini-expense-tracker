import React from 'react';
import { Search, Filter, X } from 'lucide-react';

const FilterBar = ({ filters, setFilters, onClear }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'type') {
        updated.category = ''; // Reset category when switching types to avoid mismatched filters
      }
      return updated;
    });
  };

  const hasFilters = filters.search || filters.type !== 'all' || filters.category;

  return (
    <div className="filter-bar">
      <div className="flex items-center gap-2 search-input" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1', minWidth: '200px', backgroundColor: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', padding: '0 0.75rem' }}>
        <Search size={18} color="var(--text-secondary)" />
        <input 
          type="text" 
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search transactions..." 
          style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', padding: '0.75rem 0', outline: 'none' }}
        />
      </div>
      
      <select 
        name="type" 
        value={filters.type} 
        onChange={handleChange}
        className="input-field" 
        style={{ width: 'auto', minWidth: '120px' }}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      
      <select
        name="category"
        value={filters.category}
        onChange={handleChange}
        className="input-field"
        style={{ width: 'auto', minWidth: '150px' }}
      >
        <option value="">All Categories</option>
        
        {(filters.type === 'all' || filters.type === 'income') && (
          <optgroup label="Income Categories">
            <option value="Salary">Salary</option>
            <option value="Freelance/Side Hustle">Freelance / Side Hustle</option>
            <option value="Investments">Investments / Dividends</option>
            <option value="Gifts/Grants">Gifts / Grants</option>
            <option value="Refunds/Rebates">Refunds / Rebates</option>
            <option value="Rental Income">Rental Income</option>
            <option value="Other Income">Other Income</option>
          </optgroup>
        )}
        
        {(filters.type === 'all' || filters.type === 'expense') && (
          <optgroup label="Expense Categories">
            <option value="Food & Dining">Food & Dining</option>
            <option value="Transportation">Transportation</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Shopping">Shopping</option>
            <option value="Utilities">Utilities</option>
            <option value="Health & Fitness">Health & Fitness</option>
            <option value="Personal Care">Personal Care</option>
            <option value="Education">Education</option>
            <option value="Other Expense">Other Expense</option>
          </optgroup>
        )}
      </select>

      {hasFilters && (
        <button onClick={onClear} className="btn btn-outline" title="Clear Filters">
          <X size={18} /> Clear
        </button>
      )}
    </div>
  );
};

export default FilterBar;
