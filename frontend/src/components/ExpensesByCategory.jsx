import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatMoney } from '../utils/format';

const COLORS = ['#2563eb', '#dc2626', '#16a34a', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export default function ExpensesByCategory({ byCategory }) {
  const data = Object.entries(byCategory || {})
    .filter(([, v]) => v > 0)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (!data.length) {
    return (
      <div className="card">
        <h2 className="card-title">Expenses by Category</h2>
        <p className="hint" style={{ color: 'var(--text-muted)' }}>
          No expense data
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">Expenses by Category</h2>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={95}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => formatMoney(v)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        <div className="chart-legend">
          {data.map((d, i) => (
            <span key={d.name} className="legend-item">
              <span className="legend-dot" style={{ background: COLORS[i % COLORS.length] }} />
              {d.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
