import { useMemo, useState } from 'react';
import { formatMoney } from '../utils/format';

/** Default limits from mockup; spent amounts mapped from API by_category. */
const DEFAULT_LIMITS = {
  Food: 500,
  Transportation: 200,
  Entertainment: 150,
};

function mapSpentFromApi(byCategory) {
  const c = byCategory || {};
  return {
    Food: (c.Groceries || 0) + (c.Dining || 0),
    Transportation: c.Transport || 0,
    Entertainment: c.Entertainment || 0,
  };
}

export default function BudgetTracker({ byCategory }) {
  const spentMap = useMemo(() => mapSpentFromApi(byCategory), [byCategory]);
  const [limits, setLimits] = useState(DEFAULT_LIMITS);
  const [pickCategory, setPickCategory] = useState('');
  const [limitInput, setLimitInput] = useState('');

  const budgets = Object.keys(DEFAULT_LIMITS).map((name) => ({
    name,
    spent: spentMap[name] ?? 0,
    limit: limits[name] ?? DEFAULT_LIMITS[name],
  }));

  const handleSetBudget = () => {
    if (!pickCategory || !limitInput) return;
    const val = parseFloat(limitInput);
    if (!val || val <= 0) return;
    setLimits((prev) => ({ ...prev, [pickCategory]: val }));
    setLimitInput('');
  };

  return (
    <div className="card">
      <h2 className="card-title">Budget Tracker</h2>
      <div className="budget-setup">
        <select value={pickCategory} onChange={(e) => setPickCategory(e.target.value)}>
          <option value="">Select category</option>
          {Object.keys(DEFAULT_LIMITS).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Budget limit"
          value={limitInput}
          onChange={(e) => setLimitInput(e.target.value)}
        />
        <button type="button" className="btn-primary btn-sm" onClick={handleSetBudget}>
          Set Budget
        </button>
      </div>
      {budgets.map((b) => {
        const pct = Math.min(100, (b.spent / b.limit) * 100);
        return (
          <div key={b.name} className="budget-item">
            <div className="budget-row">
              <span className="name">{b.name}</span>
              <span className="ratio">
                {formatMoney(b.spent)} / {formatMoney(b.limit)}
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
