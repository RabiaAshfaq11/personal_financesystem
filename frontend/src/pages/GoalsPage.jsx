import { useEffect, useState } from 'react';
import { getGoals } from '../api/client';
import GoalTracker from '../components/GoalTracker';

export default function GoalsPage() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGoals()
      .then(setGoals)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1 className="page-title">Goals</h1>
      {loading ? <p className="loading">Loading goals…</p> : <GoalTracker goals={goals} />}
    </>
  );
}
