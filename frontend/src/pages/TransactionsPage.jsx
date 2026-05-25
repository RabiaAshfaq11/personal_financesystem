import { useEffect, useState } from 'react';
import { getTransactions } from '../api/client';
import TransactionList from '../components/TransactionList';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTransactions()
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1 className="page-title">Transactions</h1>
      {loading ? <p className="loading">Loading transactions…</p> : <TransactionList transactions={transactions} />}
    </>
  );
}
