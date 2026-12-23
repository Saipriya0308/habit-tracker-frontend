import { useState, useEffect } from 'react';
import '../App.css';
import { API_BASE } from '../config';

const API = API_BASE + '/api/habits';

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + localStorage.getItem('token'),
  };
}

function Habits() {
  const [habits, setHabits] = useState([]);
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [error, setError] = useState('');

  const loadHabits = async () => {
    try {
      const response = await fetch(API, { headers: authHeaders() });
      const data = await response.json();
      if (response.ok) {
        setHabits(data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Please enter a habit name.');
      return;
    }
    setError('');

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ name, frequency }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message);
        return;
      }
      setName('');
      loadHabits();
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  const handleToggle = async (id) => {
    try {
      await fetch(API + '/' + id + '/toggle', { method: 'POST', headers: authHeaders() });
      loadHabits();
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(API + '/' + id, { method: 'DELETE', headers: authHeaders() });
      loadHabits();
    } catch (err) {
      setError('Cannot reach the server.');
    }
  };

  const doneCount = habits.filter((habit) => habit.done_today).length;

  return (
      <div className="dashboard">
        <h1>Habit tracker</h1>

        <div className="summary-card total-card">
          <p className="card-label">Done today</p>
          <p className="card-value">{doneCount} of {habits.length}</p>
        </div>

        <form className="panel expense-form" onSubmit={handleAdd}>
          <h2>Add a habit</h2>

          <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Save ₹200 every day"
          />

          <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
          </select>

          {error && <p className="error">{error}</p>}

          <button type="submit">Add habit</button>
        </form>

        <div className="panel">
          <h2>Your habits</h2>
          {habits.length === 0 && <p className="expense-meta">No habits yet. Add your first one above.</p>}
          {habits.map((habit) => (
              <div className="expense-row" key={habit.habit_id}>
                <div>
                  <p className="expense-title">{habit.habit_name}</p>
                  <p className="expense-meta">{habit.habit_frequency} · {habit.streak} day streak</p>
                </div>
                <div className="expense-right">
                  <button
                      className={habit.done_today ? 'done-btn done' : 'done-btn'}
                      onClick={() => handleToggle(habit.habit_id)}
                  >
                    {habit.done_today ? 'Done' : 'Mark done'}
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(habit.habit_id)}>Delete</button>
                </div>
              </div>
          ))}
        </div>
      </div>
  );
}

export default Habits;