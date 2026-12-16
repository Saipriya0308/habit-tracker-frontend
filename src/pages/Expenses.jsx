import { useState } from 'react';
import '../App.css';

const categories = ['Food', 'Transport', 'Rent', 'Bills', 'Shopping', 'Health', 'Entertainment', 'Other'];

function Expenses() {
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Monthly rent', category: 'Rent', amount: 15000, date: '2026-12-01' },
    { id: 2, title: 'Groceries', category: 'Food', amount: 2450, date: '2026-12-04' },
    { id: 3, title: 'Metro card recharge', category: 'Transport', amount: 500, date: '2026-12-06' },
    { id: 4, title: 'Electricity bill', category: 'Bills', amount: 1320, date: '2026-12-09' },
    { id: 5, title: 'Dinner with friends', category: 'Food', amount: 1800, date: '2026-12-12' },
  ]);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim().length < 2) {
      setError('Please enter what you spent on.');
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setError('Amount must be more than zero.');
      return;
    }
    if (!date) {
      setError('Please pick a date.');
      return;
    }
    setError('');
    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      category,
      amount: Number(amount),
      date,
    };
    setExpenses([newExpense, ...expenses]);
    setTitle('');
    setAmount('');
    setDate('');
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="dashboard">
      <h1>Expense tracker</h1>

      <div className="summary-card total-card">
        <p className="card-label">Total spent</p>
        <p className="card-value">₹{total.toLocaleString('en-IN')}</p>
      </div>

      <form className="panel expense-form" onSubmit={handleSubmit}>
        <h2>Add an expense</h2>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What did you spend on?"
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount in rupees"
        />

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        {error && <p className="error">{error}</p>}

        <button type="submit">Add expense</button>
      </form>

      <div className="panel">
        <h2>Your expenses</h2>
        {expenses.map((item) => (
          <div className="expense-row" key={item.id}>
            <div>
              <p className="expense-title">{item.title}</p>
              <p className="expense-meta">{item.category} · {item.date}</p>
            </div>
            <div className="expense-right">
              <span className="expense-amount">₹{item.amount.toLocaleString('en-IN')}</span>
              <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Expenses;