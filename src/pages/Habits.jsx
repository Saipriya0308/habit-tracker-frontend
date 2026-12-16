import { useState } from 'react';
import '../App.css';

function Habits() {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Log expenses every night', frequency: 'Daily', streak: 12, doneToday: false },
    { id: 2, name: 'Save ₹500', frequency: 'Daily', streak: 7, doneToday: true },
    { id: 3, name: 'Review weekly budget', frequency: 'Weekly', streak: 4, doneToday: false },
    { id: 4, name: 'Invest in SIP', frequency: 'Monthly', streak: 5, doneToday: false },
  ]);

  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [error, setError] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Please enter a habit name.');
      return;
    }
    setError('');
    const newHabit = {
      id: Date.now(),
      name: name.trim(),
      frequency,
      streak: 0,
      doneToday: false,
    };
    setHabits([newHabit, ...habits]);
    setName('');
  };

  const handleToggle = (id) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id !== id) return habit;
        if (habit.doneToday) {
          return { ...habit, doneToday: false, streak: Math.max(habit.streak - 1, 0) };
        }
        return { ...habit, doneToday: true, streak: habit.streak + 1 };
      })
    );
  };

  const handleDelete = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  const doneCount = habits.filter((habit) => habit.doneToday).length;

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
        {habits.map((habit) => (
          <div className="expense-row" key={habit.id}>
            <div>
              <p className="expense-title">{habit.name}</p>
              <p className="expense-meta">{habit.frequency} · {habit.streak} streak</p>
            </div>
            <div className="expense-right">
              <button
                className={habit.doneToday ? 'done-btn done' : 'done-btn'}
                onClick={() => handleToggle(habit.id)}
              >
                {habit.doneToday ? 'Done' : 'Mark done'}
              </button>
              <button className="delete-btn" onClick={() => handleDelete(habit.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Habits;