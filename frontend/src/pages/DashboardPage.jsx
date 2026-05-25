import { useCallback, useEffect, useMemo, useState } from 'react';
import { getReportsSummary, getTransactions } from '../api/client';
import AddTransactionForm from '../components/AddTransactionForm';
import AIRecommendations from '../components/AIRecommendations';
import BudgetTracker from '../components/BudgetTracker';
import ExpensesByCategory from '../components/ExpensesByCategory';
import Header from '../components/Header';
import RecentTransactions from '../components/RecentTransactions';
import SummaryCards from '../components/SummaryCards';

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [hiddenIds, setHiddenIds] = useState(new Set());
  const [localTx, setLocalTx] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getReportsSummary(), getTransactions()])
      .then(([s, txs]) => {
        setSummary(s);
        setTransactions(txs);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const visibleTransactions = useMemo(() => {
    const merged = [...localTx, ...transactions];
    return merged.filter((t) => !hiddenIds.has(t.id));
  }, [transactions, localTx, hiddenIds]);

  const handleAddLocal = useCallback((tx) => {
    setLocalTx((prev) => [tx, ...prev]);
  }, []);

  const handleDelete = useCallback((id) => {
    setHiddenIds((prev) => new Set(prev).add(id));
  }, []);

  const scrollToForm = () => {
    document.getElementById('add-transaction')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading) {
    return (
      <div className="app-shell">
        <p className="loading">Loading…</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header />
      <SummaryCards summary={summary} />

      <div className="two-col">
        <AddTransactionForm onAddLocal={handleAddLocal} formId="add-transaction" />
        <BudgetTracker byCategory={summary?.by_category} />
      </div>

      <button type="button" className="btn-primary btn-wide" onClick={scrollToForm}>
        + Add Transaction
      </button>

      <div className="bottom-grid">
        <ExpensesByCategory byCategory={summary?.by_category} />
        <RecentTransactions transactions={visibleTransactions} onDelete={handleDelete} />
      </div>

      <AIRecommendations />
    </div>
  );
}
