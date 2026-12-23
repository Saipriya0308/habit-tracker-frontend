import { useState, useEffect } from 'react';
import '../App.css';
import { API_BASE } from '../config';

const API = API_BASE + '/api/goals';

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + localStorage.getItem('token'),
  };
}

function Goals() {
  const [goals, setGoals] = useState([]);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [addAmounts, setAddAmounts] = useState({});

  const loadGoals = async () => {
    try {
      const response = await fetch(API, { headers: authHeaders() });
      const data = await response.json();
      if (response.ok) {
        setGoals(data);
      } else {
        setError(data.message);
      }
    } catch {
      setError('Cannot reach the server.');
    }
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleAddGoal = async (e) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Please enter a goal name.');
      return;
    }
    if (!target || Number(target) <= 0) {
      setError('Target amount must be more than zero.');
      return;
    }
    if (!date) {
      setError('Please pick a target date.');
      return;
    }
    setError('');

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ name, target, date }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message);
        return;
      }
      setName('');
      setTarget('');
      setDate('');
      loadGoals();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  const handleAddMoney = async (id) => {
    const value = Number(addAmounts[id]);
    if (!value || value <= 0) return;

    try {
      await fetch(API + '/' + id + '/add', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ amount: value }),
      });
      setAddAmounts({ ...addAmounts, [id]: '' });
      loadGoals();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(API + '/' + id, { method: 'DELETE', headers: authHeaders() });
      loadGoals();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  return (
      <div className="dashboard">
        <h1>Savings goals</h1>

        <form className="panel expense-form" onSubmit={handleAddGoal}>
          <h2>Add a goal</h2>

          <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Emergency fund"
          />

          <input
              type="number"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="Target amount in rupees"
          />

          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

          {error && <p className="error">{error}</p>}

          <button type="submit">Add goal</button>
        </form>

        {goals.length === 0 && <p className="expense-meta">No goals yet. Add your first one above.</p>}

        <div className="section-row">
          {goals.map((goal) => {
            const saved = Number(goal.goal_saved_amount);
            const targetAmount = Number(goal.goal_target_amount);
            const percent = Math.min(Math.round((saved / targetAmount) * 100), 100);
            return (
                <div className="panel" key={goal.goal_id}>
                  <h2>{goal.goal_name}</h2>
                  <p className="expense-meta">Target date: {goal.goal_target_date}</p>

                  <div className="goal-top">
                    <span>₹{saved.toLocaleString('en-IN')} of ₹{targetAmount.toLocaleString('en-IN')}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: percent + '%' }}></div>
                  </div>

                  <div className="add-money">
                    <input
                        type="number"
                        value={addAmounts[goal.goal_id] || ''}
                        onChange={(e) => setAddAmounts({ ...addAmounts, [goal.goal_id]: e.target.value })}
                        placeholder="Add money"
                    />
                    <button onClick={() => handleAddMoney(goal.goal_id)}>Add</button>
                  </div>

                  <button className="delete-btn" onClick={() => handleDelete(goal.goal_id)}>Delete goal</button>
                </div>
            );
          })}
        </div>
      </div>
  );
}

export default Goals;