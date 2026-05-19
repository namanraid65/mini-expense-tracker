import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const TransactionForm = ({ transaction, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
    category: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transaction) {
      setFormData({
        ...transaction,
        date: new Date(transaction.date).toISOString().split('T')[0]
      });
    }
  }, [transaction]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.amount || Number(formData.amount) <= 0) newErrors.amount = 'Valid amount > 0 is required';
    if (!formData.type) newErrors.type = 'Type is required';
    if (!formData.date) newErrors.date = 'Date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'type') {
        updated.category = ''; // Reset category when switching between income and expense
      }
      return updated;
    });
    // Clear error for the field being typed in
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    } else {
      toast.error('Please fix the errors in the form');
    }
  };

  return (
    <div className="modal-overlay animate-fade-in flex items-center justify-center p-4">
      <div className="modal-content card" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{transaction ? 'Edit Transaction' : 'New Transaction'}</h2>
          <button onClick={onClose} className="action-btn" title="Close">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label className="form-label block mb-1">Title <span className="text-danger">*</span></label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`input-field w-full ${errors.title ? 'border-danger' : ''}`}
              placeholder="e.g. Grocery Shopping"
            />
            {errors.title && <span className="text-danger text-sm mt-1 block">{errors.title}</span>}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label block mb-1">Amount <span className="text-danger">*</span></label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                step="0.01"
                min="0.01"
                className={`input-field w-full ${errors.amount ? 'border-danger' : ''}`}
                placeholder="0.00"
              />
              {errors.amount && <span className="text-danger text-sm mt-1 block">{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label className="form-label block mb-1">Date <span className="text-danger">*</span></label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`input-field w-full ${errors.date ? 'border-danger' : ''}`}
              />
              {errors.date && <span className="text-danger text-sm mt-1 block">{errors.date}</span>}
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label block mb-1">Type <span className="text-danger">*</span></label>
            <div className="flex gap-4" style={{ display: 'flex', gap: '1rem' }}>
              <label className={`radio-label flex-1 cursor-pointer ${formData.type === 'expense' ? 'active-expense' : ''}`} style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', textAlign: 'center', transition: 'all 0.2s', borderColor: formData.type === 'expense' ? 'var(--danger-color)' : 'var(--border-color)', backgroundColor: formData.type === 'expense' ? 'rgba(239, 68, 68, 0.1)' : 'transparent' }}>
                <input
                  type="radio"
                  name="type"
                  value="expense"
                  checked={formData.type === 'expense'}
                  onChange={handleChange}
                  className="hidden"
                  style={{ display: 'none' }}
                />
                Expense
              </label>
              <label className={`radio-label flex-1 cursor-pointer ${formData.type === 'income' ? 'active-income' : ''}`} style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', textAlign: 'center', transition: 'all 0.2s', borderColor: formData.type === 'income' ? 'var(--success-color)' : 'var(--border-color)', backgroundColor: formData.type === 'income' ? 'rgba(34, 197, 94, 0.1)' : 'transparent' }}>
                <input
                  type="radio"
                  name="type"
                  value="income"
                  checked={formData.type === 'income'}
                  onChange={handleChange}
                  className="hidden"
                  style={{ display: 'none' }}
                />
                Income
              </label>
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="form-label block mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field w-full"
            >
              <option value="">Select a category</option>
              {formData.type === 'income' ? (
                <>
                  <option value="Salary">Salary</option>
                  <option value="Freelance/Side Hustle">Freelance / Side Hustle</option>
                  <option value="Investments">Investments / Dividends</option>
                  <option value="Gifts/Grants">Gifts / Grants</option>
                  <option value="Refunds/Rebates">Refunds / Rebates</option>
                  <option value="Rental Income">Rental Income</option>
                  <option value="Other Income">Other Income</option>
                </>
              ) : (
                <>
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Health & Fitness">Health & Fitness</option>
                  <option value="Personal Care">Personal Care</option>
                  <option value="Education">Education</option>
                  <option value="Other Expense">Other Expense</option>
                </>
              )}
            </select>
          </div>

          <div className="form-group mb-6">
            <label className="form-label block mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field w-full"
              placeholder="Add notes (optional)"
              rows="3"
              style={{ resize: 'vertical' }}
            ></textarea>
          </div>

          <div className="flex justify-end gap-3" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary flex items-center gap-2">
              <Save size={18} /> {transaction ? 'Update' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
