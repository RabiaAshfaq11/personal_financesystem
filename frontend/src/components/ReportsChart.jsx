import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const PIE_COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#a78bfa'];

export default function ReportsChart({ summary }) {
  if (!summary) return <p className="loading">Loading reports…</p>;

  const categoryData = Object.entries(summary.by_category || {}).map(([name, value]) => ({
    name,
    value,
  }));

  const trend = summary.monthly_trend || [];

  return (
    <div className="charts-row">
      <div className="card">
        <h2>Expenses by Category</h2>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {categoryData.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => `$${Number(v).toFixed(2)}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2>Income vs Expenses (Monthly)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3a4f" />
            <XAxis dataKey="month" stroke="#8b9cb3" />
            <YAxis stroke="#8b9cb3" />
            <Tooltip
              contentStyle={{ background: '#1a2332', border: '1px solid #2d3a4f' }}
              formatter={(v) => `$${Number(v).toLocaleString()}`}
            />
            <Legend />
            <Bar dataKey="income" fill="#22c55e" name="Income" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#ef4444" name="Expenses" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <h2>Savings Growth</h2>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3a4f" />
            <XAxis dataKey="month" stroke="#8b9cb3" />
            <YAxis stroke="#8b9cb3" />
            <Tooltip
              contentStyle={{ background: '#1a2332', border: '1px solid #2d3a4f' }}
              formatter={(v) => `$${Number(v).toLocaleString()}`}
            />
            <Line type="monotone" dataKey="savings" stroke="#a78bfa" strokeWidth={2} dot={{ fill: '#a78bfa' }} name="Savings" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
