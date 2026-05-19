import React from 'react';
import TransactionItem from './TransactionItem';
import EmptyState from './EmptyState';

const TransactionList = ({ transactions, onEdit, onDelete }) => {
  if (!transactions || transactions.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="transactions-list">
      {transactions.map(transaction => (
        <TransactionItem 
          key={transaction._id} 
          transaction={transaction} 
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TransactionList;
