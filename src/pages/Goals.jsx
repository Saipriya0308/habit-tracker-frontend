import { useState } from 'react';
import '../App.css';

function Goals() {
  const [goals, setGoals] = useState([
    { id: 1, name: 'Emergency fund', saved: 90000, target: 150000, date: '2027-06-30' },
    { id: 2, name: 'Goa trip', saved: 18000, target: 40000, date: '2027-03-15' },
    { id: 3, name: 'New laptop', saved: 35000, target: 70000, date: '2027-05-01' },
  ]);

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [addAmounts, setAddAmounts] = useState({});

  const handleAddGoal = (e) => {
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
    const newGoal = {
      id: Date.now(),
      name: name.trim(),
      saved: 0,
      target: Number(target),
      date,
    };
    setGoals([newGoal, ...goals]);
    setName('');
    setTarget('');
    setDate('');
  };

  const handleAddMoney = (id) => {
    const value = Number(addAmounts[id]);
    if (!value || value <= 0) return;
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, saved: goal.saved + value } : goal
      )
    );
    setAddAmounts({ ...addAmounts, [id]: '' });
  };

  const handleDelete = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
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

      <div className="section-row">
        {goals.map((goal) => {
          const percent = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
          return (
            <div className="panel" key={goal.id}>
              <h2>{goal.name}</h2>
              <p className="expense-meta">Target date: {goal.date}</p>

              <div className="goal-top">
                <span>₹{goal.saved.toLocaleString('en-IN')} of ₹{goal.target.toLocaleString('en-IN')}</span>
                <span>{percent}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: percent + '%' }}></div>
              </div>

              <div className="add-money">
                <input
                  type="number"
                  value={addAmounts[goal.id] || ''}
                  onChange={(e) => setAddAmounts({ ...addAmounts, [goal.id]: e.target.value })}
                  placeholder="Add money"
                />
                <button onClick={() => handleAddMoney(goal.id)}>Add</button>
              </div>

              <button className="delete-btn" onClick={() => handleDelete(goal.id)}>Delete goal</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Goals;