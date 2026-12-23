import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import '../App.css';
import { API_BASE } from '../config';

const API = API_BASE + '/api';
const colors = ['#2e7d32', '#66bb6a', '#ffa726', '#42a5f5', '#ab47bc', '#bdbdbd'];

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + localStorage.getItem('token'),
  };
}

function Analytics() {
  const [data, setData] = useState({ incomeExpenses: [], netWorth: [], categories: [] });
  const [source, setSource] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const loadAnalytics = async () => {
    try {
      const response = await fetch(API + '/analytics', { headers: authHeaders() });
      const result = await response.json();
      if (response.ok) {
        setData(result);
      } else {
        setError(result.message);
      }
    } catch {
      setError('Cannot reach the server.');
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const handleAddIncome = async (e) => {
    e.preventDefault();
    if (source.trim().length < 2) {
      setError('Please enter the income source.');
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
      const response = await fetch(API + '/income', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ source, amount, date }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message);
        return;
      }
      setSource('');
      setAmount('');
      setDate('');
      loadAnalytics();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  return (
      <div className="dashboard">
        <h1>Wealth analytics</h1>

        <form className="panel expense-form chart-panel" onSubmit={handleAddIncome}>
          <h2>Add income</h2>

          <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="e.g. Salary"
          />

          <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount in rupees"
          />

          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

          {error && <p className="error">{error}</p>}

          <button type="submit">Add income</button>
        </form>

        <div className="panel chart-panel">
          <h2>Net worth over time</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.netWorth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="netWorth" stroke="#2e7d32" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="section-row">
          <div className="panel">
            <h2>Income vs expenses</h2>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.incomeExpenses}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#2e7d32" />
                <Bar dataKey="expenses" fill="#ef5350" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="panel">
            <h2>This month's spending</h2>
            {data.categories.length === 0 ? (
                <p className="expense-meta">No expenses this month yet.</p>
            ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={data.categories} dataKey="value" nameKey="name" outerRadius={90} label>
                      {data.categories.map((entry, index) => (
                          <Cell key={entry.name} fill={colors[index % colors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
  );
}

export default Analytics;