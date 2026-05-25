import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getTransactions = () => api.get('/transactions').then((r) => r.data);
export const getGoals = () => api.get('/goals').then((r) => r.data);
export const getReportsSummary = () => api.get('/reports/summary').then((r) => r.data);
export const postRecommendations = () => api.post('/recommendations').then((r) => r.data);

export default api;
