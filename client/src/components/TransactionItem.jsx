import React from 'react';
import { Edit2, Trash2, Calendar, Tag } from 'lucide-react';
import { format } from 'date-fns';

const TransactionItem = ({ transaction, onEdit, onDelete }) => {
  const { _id, title, description, amount, type, date, category } = transaction;
  
  const isIncome = type === 'income';
  
  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);

  return (
    <div className={`transaction-item ${type} animate-fade-in`}>
      <div className="tx-header">
        <div>
          <h3 className="tx-title">{title}</h3>
          <div className="flex items-center gap-2 tx-date">
            <Calendar size={14} />
            <span>{format(new Date(date), 'MMM dd, yyyy')}</span>
          </div>
        </div>
        <div className={`tx-amount ${type}`}>
          {isIncome ? '+' : '-'}{formattedAmount}
        </div>
      </div>
      
      {description && (
        <p className="tx-desc">{description}</p>
      )}
      
      <div className="tx-footer">
        <div>
          {category && (
            <span className="tx-category flex items-center gap-1 inline-flex">
              <Tag size={12} /> {category}
            </span>
          )}
        </div>
        <div className="tx-actions">
          <button 
            onClick={() => onEdit(transaction)} 
            className="action-btn"
            title="Edit"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={() => onDelete(_id)} 
            className="action-btn delete"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
