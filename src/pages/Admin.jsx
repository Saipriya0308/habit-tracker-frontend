import { useState, useEffect } from 'react';
import '../App.css';
import { API_BASE } from '../config';

const API = API_BASE + '/api/admin';

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + localStorage.getItem('token'),
  };
}

function Admin() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    habitsTracked: 0,
    openFeedback: 0,
  });
  const [users, setUsers] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [error, setError] = useState('');

  let currentUserId = null;
  try {
    currentUserId = JSON.parse(localStorage.getItem('user')).userId;
  } catch {
    currentUserId = null;
  }

  const loadOverview = async () => {
    try {
      const response = await fetch(API + '/overview', { headers: authHeaders() });
      const data = await response.json();
      if (response.ok) {
        setStats(data.stats);
        setUsers(data.users);
        setFeedback(data.feedback);
        setError('');
      } else {
        setError(data.message);
      }
    } catch {
      setError('Cannot reach the server.');
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleRemove = async (id) => {
    try {
      const response = await fetch(API + '/users/' + id, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message);
        return;
      }
      loadOverview();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  const handleResolve = async (id) => {
    try {
      await fetch(API + '/feedback/' + id + '/toggle', {
        method: 'PUT',
        headers: authHeaders(),
      });
      loadOverview();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  return (
      <div className="dashboard">
        <h1>Admin panel</h1>

        {error && <p className="error">{error}</p>}

        <div className="card-row">
          <div className="summary-card">
            <p className="card-label">Total users</p>
            <p className="card-value">{stats.totalUsers}</p>
          </div>
          <div className="summary-card">
            <p className="card-label">Active in last 30 days</p>
            <p className="card-value">{stats.activeUsers}</p>
          </div>
          <div className="summary-card">
            <p className="card-label">Habits being tracked</p>
            <p className="card-value">{stats.habitsTracked}</p>
          </div>
          <div className="summary-card">
            <p className="card-label">Open feedback</p>
            <p className="card-value">{stats.openFeedback}</p>
          </div>
        </div>

        <div className="panel chart-panel">
          <h2>Users</h2>
          {users.map((user) => (
              <div className="expense-row" key={user.user_id}>
                <div>
                  <p className="expense-title">
                    {user.user_name} {user.user_role === 'admin' && '(admin)'}
                  </p>
                  <p className="expense-meta">
                    {user.user_email} · Joined {user.joined}
                  </p>
                </div>
                <div className="expense-right">
                  <span>{user.habit_count} habits · {user.expense_count} expenses</span>
                  {user.user_id !== currentUserId && (
                      <button className="delete-btn" onClick={() => handleRemove(user.user_id)}>
                        Remove
                      </button>
                  )}
                </div>
              </div>
          ))}
        </div>

        <div className="panel">
          <h2>Feedback and complaints</h2>
          {feedback.length === 0 && <p className="expense-meta">No feedback yet.</p>}
          {feedback.map((item) => (
              <div className="expense-row" key={item.feedback_id}>
                <div>
                  <p className="expense-title">{item.feedback_message}</p>
                  <p className="expense-meta">From {item.user_name}</p>
                </div>
                <button
                    className={item.feedback_resolved ? 'done-btn done' : 'done-btn'}
                    onClick={() => handleResolve(item.feedback_id)}
                >
                  {item.feedback_resolved ? 'Resolved' : 'Mark resolved'}
                </button>
              </div>
          ))}
        </div>
      </div>
  );
}

export default Admin;