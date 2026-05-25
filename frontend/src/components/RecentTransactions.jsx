import { formatDisplayDate, formatMoney } from '../utils/format';

export default function RecentTransactions({ transactions, onDelete }) {
  const recent = [...(transactions || [])]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  if (!recent.length) {
    return (
      <div className="card">
        <h2 className="card-title">Recent Transactions</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">Recent Transactions</h2>
      <ul className="tx-list">
        {recent.map((tx) => {
          const isIncome = tx.amount >= 0;
          return (
            <li key={tx.id} className="tx-item">
              <div className={`tx-icon ${isIncome ? 'income' : 'expense'}`} aria-hidden="true">
                {isIncome ? '↗' : '↘'}
              </div>
              <div className="tx-body">
                <div className="title">{tx.description}</div>
                <div className="meta">
                  {tx.category} • {formatDisplayDate(tx.date)}
                </div>
              </div>
              <span className={`tx-amount ${isIncome ? 'income' : 'expense'}`}>
                {isIncome ? '+' : ''}
                {formatMoney(tx.amount)}
              </span>
              <button
                type="button"
                className="tx-delete"
                title="Remove from view"
                onClick={() => onDelete?.(tx.id)}
                aria-label="Delete transaction"
              >
                🗑
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
