import React, { useState, useEffect } from 'react';
import './App.css';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Summary from './components/Summary';
import Chart from './components/Chart';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>💰 Budget Tracker</h1>
          <p>Take control of your finances</p>
        </div>
      </header>

      <div className="dashboard">
        <div className="dashboard-grid">
          <div className="card summary-card">
            <Summary 
              balance={balance}
              income={totalIncome}
              expenses={totalExpenses}
            />
          </div>

          <div className="card chart-card">
            <Chart transactions={transactions} />
          </div>

          <div className="card form-card">
            <TransactionForm onAddTransaction={addTransaction} />
          </div>

          <div className="card list-card">
            <TransactionList 
              transactions={transactions}
              onDeleteTransaction={deleteTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
