import { useState, useEffect } from 'react';
import '../App.css';
import { API_BASE } from '../config';

const API = API_BASE + '/api/dashboard';

function formatMoney(value) {
  return '₹' + Number(value).toLocaleString('en-IN');
}

function Dashboard() {
  const [data, setData] = useState({
    netWorth: 0,
    monthIncome: 0,
    monthExpenses: 0,
    monthSaved: 0,
    habits: [],
    goals: [],
  });
  const [error, setError] = useState('');

  let userName = '';
  try {
    userName = JSON.parse(localStorage.getItem('user')).name;
  } catch {
    userName = '';
  }

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await fetch(API, {
          headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
        });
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
    loadDashboard();
  }, []);

  const summary = [
    { label: 'Net worth', value: formatMoney(data.netWorth) },
    { label: 'Income this month', value: formatMoney(data.monthIncome) },
    { label: 'Expenses this month', value: formatMoney(data.monthExpenses) },
    { label: 'Saved this month', value: formatMoney(data.monthSaved) },
  ];

  return (
      <div className="dashboard">
        <h1>{userName ? 'Welcome, ' + userName : 'Your financial dashboard'}</h1>

        {error && <p className="error">{error}</p>}

        <div className="card-row">
          {summary.map((item) => (
              <div className="summary-card" key={item.label}>
                <p className="card-label">{item.label}</p>
                <p className="card-value">{item.value}</p>
              </div>
          ))}
        </div>

        <div className="section-row">
          <div className="panel">
            <h2>Habit streaks</h2>
            {data.habits.length === 0 && (
                <p className="expense-meta">No habits yet. Add one on the Habits page.</p>
            )}
            {data.habits.map((habit) => (
                <div className="habit-item" key={habit.habit_id}>
                  <span>{habit.habit_name}</span>
                  <span className="streak">{habit.streak} days</span>
                </div>
            ))}
          </div>

          <div className="panel">
            <h2>Savings goals</h2>
            {data.goals.length === 0 && (
                <p className="expense-meta">No goals yet. Add one on the Goals page.</p>
            )}
            {data.goals.map((goal) => {
              const percent = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
              return (
                  <div className="goal-item" key={goal.goal_id}>
                    <div className="goal-top">
                      <span>{goal.goal_name}</span>
                      <span>{percent}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: percent + '%' }}></div>
                    </div>
                  </div>
              );
            })}
          </div>
        </div>
      </div>
  );
}

export default Dashboard;