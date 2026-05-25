import { useEffect, useState } from 'react';
import { getReportsSummary } from '../api/client';
import ReportsChart from '../components/ReportsChart';

export default function ReportsPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReportsSummary()
      .then(setSummary)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1 className="page-title">Reports</h1>
      {loading ? <p className="loading">Loading reports…</p> : <ReportsChart summary={summary} />}
    </>
  );
}
