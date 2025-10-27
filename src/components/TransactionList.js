import React from 'react';
import './TransactionList.css';

function TransactionList({ transactions, onDeleteTransaction }) {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (transactions.length === 0) {
    return (
      <div className="transaction-list">
        <h2 className="list-title">Recent Transactions</h2>
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <p>No transactions yet</p>
          <p className="empty-subtitle">Add your first transaction to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <h2 className="list-title">Recent Transactions</h2>
      
      <div className="transactions">
        {sortedTransactions.map(transaction => (
          <div 
            key={transaction.id} 
            className={`transaction-item ${transaction.type}`}
          >
            <div className="transaction-info">
              <div className="transaction-header">
                <span className="transaction-description">
                  {transaction.description}
                </span>
                <span className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </span>
              </div>
              <div className="transaction-meta">
                <span className="transaction-category">
                  {transaction.category}
                </span>
                <span className="transaction-date">
                  {formatDate(transaction.date)}
                </span>
              </div>
            </div>
            <button
              className="delete-button"
              onClick={() => onDeleteTransaction(transaction.id)}
              aria-label="Delete transaction"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransactionList;
