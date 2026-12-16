import '../App.css';

function Dashboard() {
  const summary = [
    { label: 'Net worth', value: '₹4,85,000' },
    { label: 'Income this month', value: '₹62,000' },
    { label: 'Expenses this month', value: '₹38,500' },
    { label: 'Saved this month', value: '₹23,500' },
  ];

  const habits = [
    { name: 'Log expenses every night', streak: 12 },
    { name: 'Save ₹500 daily', streak: 7 },
    { name: 'Invest in SIP monthly', streak: 5 },
  ];

  const goals = [
    { name: 'Emergency fund', saved: 90000, target: 150000 },
    { name: 'Goa trip', saved: 18000, target: 40000 },
    { name: 'New laptop', saved: 35000, target: 70000 },
  ];

  return (
    <div className="dashboard">
      <h1>Your financial dashboard</h1>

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
          {habits.map((habit) => (
            <div className="habit-item" key={habit.name}>
              <span>{habit.name}</span>
              <span className="streak">{habit.streak} days</span>
            </div>
          ))}
        </div>

        <div className="panel">
          <h2>Savings goals</h2>
          {goals.map((goal) => {
            const percent = Math.round((goal.saved / goal.target) * 100);
            return (
              <div className="goal-item" key={goal.name}>
                <div className="goal-top">
                  <span>{goal.name}</span>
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