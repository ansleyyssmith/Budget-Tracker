import React from 'react';
import './Summary.css';

function Summary({ balance, income, expenses }) {
  return (
    <div className="summary">
      <h2 className="summary-title">Financial Overview</h2>
      
      <div className="summary-grid">
        <div className="summary-item balance">
          <div className="summary-icon">💵</div>
          <div className="summary-details">
            <p className="summary-label">Current Balance</p>
            <p className={`summary-value ${balance >= 0 ? 'positive' : 'negative'}`}>
              ${balance.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="summary-item income">
          <div className="summary-icon">📈</div>
          <div className="summary-details">
            <p className="summary-label">Total Income</p>
            <p className="summary-value positive">
              ${income.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="summary-item expenses">
          <div className="summary-icon">📉</div>
          <div className="summary-details">
            <p className="summary-label">Total Expenses</p>
            <p className="summary-value negative">
              ${expenses.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;
