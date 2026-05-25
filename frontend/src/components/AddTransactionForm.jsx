import { useState } from 'react';
import { todayIso } from '../utils/format';

const CATEGORIES = [
  'Food',
  'Transportation',
  'Entertainment',
  'Groceries',
  'Dining',
  'Transport',
  'Housing',
  'Utilities',
  'Shopping',
  'Health',
  'Salary',
  'Income',
];

/** UI-only form — not persisted to backend (prototype). */
export default function AddTransactionForm({ onAddLocal, formId = 'add-transaction' }) {
  const [type, setType] = useState('Expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(todayIso());
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!num || !category || !description.trim()) return;

    const signed = type === 'Income' ? Math.abs(num) : -Math.abs(num);
    onAddLocal?.({
      id: `local-${Date.now()}`,
      date,
      description: description.trim(),
      amount: signed,
      category: category === 'Salary' ? 'Income' : category,
    });

    setAmount('');
    setCategory('');
    setDescription('');
  };

  return (
    <div className="card" id={formId}>
      <h2 className="card-title">Add Transaction</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="tx-type">Type</label>
            <select id="tx-type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="tx-amount">Amount ($)</label>
            <input
              id="tx-amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="tx-date">Date</label>
            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="form-field full">
            <label htmlFor="tx-desc">Description</label>
            <input
              id="tx-desc"
              type="text"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">
          + Add Transaction
        </button>
      </form>
    </div>
  );
}
