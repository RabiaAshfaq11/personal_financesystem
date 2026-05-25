import { formatMoney } from '../utils/format';

export default function SummaryCards({ summary }) {
  if (!summary) return null;

  const balance = summary.savings ?? summary.income - summary.expenses;

  return (
    <div className="summary-grid">
      <div className="summary-card income">
        <div>
          <div className="label">Total Income</div>
          <div className="value">{formatMoney(summary.income)}</div>
        </div>
        <div className="summary-icon income" aria-hidden="true">
          ↗
        </div>
      </div>
      <div className="summary-card expense">
        <div>
          <div className="label">Total Expenses</div>
          <div className="value">{formatMoney(summary.expenses)}</div>
        </div>
        <div className="summary-icon expense" aria-hidden="true">
          ↘
        </div>
      </div>
      <div className="summary-card balance">
        <div>
          <div className="label">Balance</div>
          <div className="value">{formatMoney(balance)}</div>
        </div>
        <div className="summary-icon balance" aria-hidden="true">
          👛
        </div>
      </div>
    </div>
  );
}
