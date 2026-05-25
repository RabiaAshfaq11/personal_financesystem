import { useState } from 'react';
import { postRecommendations } from '../api/client';

export default function AIRecommendations() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await postRecommendations();
      setTips(data.tips || []);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card ai-card">
      <h2 className="card-title">AI Recommendations</h2>
      <p className="hint">Personalized tips from your financial snapshot (POST /recommendations).</p>
      <div className="ai-row">
        <button type="button" className="btn-primary" onClick={handleFetch} disabled={loading}>
          {loading ? 'Generating…' : 'Get Recommendations'}
        </button>
      </div>
      {error && <p className="error-msg">{error}</p>}
      {tips.length > 0 && (
        <ul className="tips-list">
          {tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
