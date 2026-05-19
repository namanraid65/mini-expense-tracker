import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="card text-center" style={{ padding: '3rem 1.5rem', borderColor: 'var(--danger-color)' }}>
      <AlertCircle size={48} color="var(--danger-color)" style={{ margin: '0 auto 1rem' }} />
      <h3 className="text-xl font-bold text-danger mb-2">Oops! Something went wrong</h3>
      <p className="text-secondary mb-4">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-outline">
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
