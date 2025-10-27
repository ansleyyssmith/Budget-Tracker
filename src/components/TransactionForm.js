import React, { useState } from 'react';
import './TransactionForm.css';

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'];
const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Education', 'Other'];

function TransactionForm({ onAddTransaction }) {
  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!description || !amount || !category) {
      alert('Please fill in all fields');
      return;
    }

    if (parseFloat(amount) <= 0) {
      alert('Amount must be greater than 0');
      return;
    }

    onAddTransaction({
      type,
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString()
    });

    // Reset form
    setDescription('');
    setAmount('');
    setCategory('');
  };

  return (
    <div className="transaction-form">
      <h2 className="form-title">Add Transaction</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Type</label>
          <div className="type-selector">
            <button
              type="button"
              className={`type-button ${type === 'income' ? 'active income' : ''}`}
              onClick={() => {
                setType('income');
                setCategory('');
              }}
            >
              📈 Income
            </button>
            <button
              type="button"
              className={`type-button ${type === 'expense' ? 'active expense' : ''}`}
              onClick={() => {
                setType('expense');
                setCategory('');
              }}
            >
              📉 Expense
            </button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="description">Description</label>
          <input
            id="description"
            type="text"
            className="form-input"
            placeholder="e.g., Grocery shopping"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            className="form-input"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">Category</label>
          <select
            id="category"
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit-button">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;
