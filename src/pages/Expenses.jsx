import { useState, useEffect } from 'react';
import '../App.css';
import { API_BASE } from '../config';

const API = API_BASE + '/api/expenses';
const categories = ['Food', 'Transport', 'Rent', 'Bills', 'Shopping', 'Health', 'Entertainment', 'Other'];

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + localStorage.getItem('token'),
  };
}

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const loadExpenses = async () => {
    try {
      const response = await fetch(API, { headers: authHeaders() });
      const data = await response.json();
      if (response.ok) {
        setExpenses(data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleSubmit = async (e) => {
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

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ title, category, amount, date }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message);
        return;
      }
      setTitle('');
      setAmount('');
      setDate('');
      loadExpenses();
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(API + '/' + id, { method: 'DELETE', headers: authHeaders() });
      loadExpenses();
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  const total = expenses.reduce((sum, item) => sum + Number(item.expense_amount), 0);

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
          {expenses.length === 0 && <p className="expense-meta">No expenses yet. Add your first one above.</p>}
          {expenses.map((item) => (
              <div className="expense-row" key={item.expense_id}>
                <div>
                  <p className="expense-title">{item.expense_title}</p>
                  <p className="expense-meta">
                    {item.expense_category} · {item.expense_date.slice(0, 10)}
                  </p>
                </div>
                <div className="expense-right">
              <span className="expense-amount">
                ₹{Number(item.expense_amount).toLocaleString('en-IN')}
              </span>
                  <button className="delete-btn" onClick={() => handleDelete(item.expense_id)}>
                    Delete
                  </button>
                </div>
              </div>
          ))}
        </div>
      </div>
  );
}

export default Expenses;