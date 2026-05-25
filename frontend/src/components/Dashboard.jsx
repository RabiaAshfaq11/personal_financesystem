export default function Dashboard({ summary }) {
  if (!summary) return null;

  const fmt = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  return (
    <div className="kpi-grid">
      <div className="kpi-card income">
        <div className="label">Monthly Income</div>
        <div className="value">{fmt(summary.income)}</div>
      </div>
      <div className="kpi-card expense">
        <div className="label">Monthly Expenses</div>
        <div className="value">{fmt(summary.expenses)}</div>
      </div>
      <div className="kpi-card savings">
        <div className="label">Monthly Savings</div>
        <div className="value">{fmt(summary.savings)}</div>
      </div>
    </div>
  );
}
