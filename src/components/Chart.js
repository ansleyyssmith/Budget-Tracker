import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './Chart.css';

const COLORS = {
  // Income colors
  'Salary': '#10b981',
  'Freelance': '#14b8a6',
  'Investment': '#06b6d4',
  'Gift': '#0ea5e9',
  'Other Income': '#3b82f6',
  
  // Expense colors
  'Food': '#ef4444',
  'Transport': '#f97316',
  'Entertainment': '#f59e0b',
  'Shopping': '#eab308',
  'Bills': '#84cc16',
  'Healthcare': '#22c55e',
  'Education': '#14b8a6',
  'Other Expense': '#6366f1'
};

function Chart({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="chart">
        <h2 className="chart-title">Spending by Category</h2>
        <div className="chart-empty">
          <div className="chart-empty-icon">📊</div>
          <p>No data to display</p>
          <p className="chart-empty-subtitle">Add transactions to see your spending breakdown</p>
        </div>
      </div>
    );
  }

  // Calculate category totals for expenses
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      const category = transaction.category;
      acc[category] = (acc[category] || 0) + transaction.amount;
      return acc;
    }, {});

  const chartData = Object.entries(expensesByCategory).map(([category, amount]) => ({
    name: category,
    value: parseFloat(amount.toFixed(2))
  }));

  if (chartData.length === 0) {
    return (
      <div className="chart">
        <h2 className="chart-title">Spending by Category</h2>
        <div className="chart-empty">
          <div className="chart-empty-icon">📊</div>
          <p>No expenses to display</p>
          <p className="chart-empty-subtitle">Add some expenses to see your spending breakdown</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].name}</p>
          <p className="tooltip-value">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart">
      <h2 className="chart-title">Spending by Category</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[entry.name] || COLORS['Other Expense']} 
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Chart;
