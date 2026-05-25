const CATEGORY_COLORS = {
  Income: '#22c55e',
  Groceries: '#3b82f6',
  Dining: '#f59e0b',
  Transport: '#8b5cf6',
  Housing: '#ec4899',
  Utilities: '#06b6d4',
  Shopping: '#f97316',
  Entertainment: '#a78bfa',
  Health: '#14b8a6',
};

export default function TransactionList({ transactions }) {
  if (!transactions?.length) {
    return <p className="loading">No transactions loaded.</p>;
  }

  const fmt = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="card table-wrap">
      <h2>All Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.date}</td>
              <td>{tx.description}</td>
              <td>
                <span
                  className="category-badge"
                  style={{
                    background: `${CATEGORY_COLORS[tx.category] || '#3b82f6'}22`,
                    color: CATEGORY_COLORS[tx.category] || '#3b82f6',
                  }}
                >
                  {tx.category}
                </span>
              </td>
              <td className={tx.amount >= 0 ? 'amount-positive' : 'amount-negative'}>
                {fmt(tx.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
