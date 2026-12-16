import { useState } from 'react';
import '../App.css';

function Admin() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Ravi Kumar', email: 'ravi.kumar@example.com', joined: '2026-09-12', habits: 4 },
    { id: 2, name: 'Ananya Reddy', email: 'ananya.reddy@example.com', joined: '2026-10-03', habits: 3 },
    { id: 3, name: 'Karthik Rao', email: 'karthik.rao@example.com', joined: '2026-10-21', habits: 5 },
    { id: 4, name: 'Meera Nair', email: 'meera.nair@example.com', joined: '2026-11-08', habits: 2 },
  ]);

  const [feedback, setFeedback] = useState([
    { id: 1, user: 'Ananya Reddy', message: 'Please add a dark mode.', resolved: false },
    { id: 2, user: 'Ravi Kumar', message: 'Streak reset even though I marked the habit done.', resolved: false },
    { id: 3, user: 'Meera Nair', message: 'Loved the goals page, very clear.', resolved: true },
  ]);

  const handleRemove = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleResolve = (id) => {
    setFeedback(
      feedback.map((item) =>
        item.id === id ? { ...item, resolved: !item.resolved } : item
      )
    );
  };

  const openFeedback = feedback.filter((item) => !item.resolved).length;
  const totalHabits = users.reduce((sum, user) => sum + user.habits, 0);

  return (
    <div className="dashboard">
      <h1>Admin panel</h1>

      <div className="card-row">
        <div className="summary-card">
          <p className="card-label">Total users</p>
          <p className="card-value">{users.length}</p>
        </div>
        <div className="summary-card">
          <p className="card-label">Habits being tracked</p>
          <p className="card-value">{totalHabits}</p>
        </div>
        <div className="summary-card">
          <p className="card-label">Open feedback</p>
          <p className="card-value">{openFeedback}</p>
        </div>
      </div>

      <div className="panel chart-panel">
        <h2>Users</h2>
        {users.map((user) => (
          <div className="expense-row" key={user.id}>
            <div>
              <p className="expense-title">{user.name}</p>
              <p className="expense-meta">{user.email} · Joined {user.joined}</p>
            </div>
            <div className="expense-right">
              <span>{user.habits} habits</span>
              <button className="delete-btn" onClick={() => handleRemove(user.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="panel">
        <h2>Feedback and complaints</h2>
        {feedback.map((item) => (
          <div className="expense-row" key={item.id}>
            <div>
              <p className="expense-title">{item.message}</p>
              <p className="expense-meta">From {item.user}</p>
            </div>
            <button
              className={item.resolved ? 'done-btn done' : 'done-btn'}
              onClick={() => handleResolve(item.id)}
            >
              {item.resolved ? 'Resolved' : 'Mark resolved'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;