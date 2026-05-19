import React from 'react';
import { FileText } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="empty-state animate-fade-in">
      <FileText size={48} className="empty-icon mx-auto" style={{ margin: '0 auto 1rem' }} />
      <h3 className="text-xl font-bold mb-2">No transactions found</h3>
      <p className="empty-text">Add a new transaction or adjust your filters.</p>
    </div>
  );
};

export default EmptyState;
