export default function GoalTracker({ goals }) {
  if (!goals?.length) {
    return <p className="loading">No goals loaded.</p>;
  }

  const fmt = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  return (
    <div className="card">
      <h2>Savings Goals</h2>
      {goals.map((goal) => {
        const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
        return (
          <div key={goal.id} className="goal-item">
            <div className="goal-header">
              <span>
                <strong>{goal.name}</strong>
                <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                  due {goal.deadline}
                </span>
              </span>
              <span>
                {fmt(goal.current)} / {fmt(goal.target)} ({pct}%)
              </span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
