// frontend/src/components/AddExpense.jsx
import React, { useState } from 'react';
import axios from '../api';

export default function AddExpense({ onAdded }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('other');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { amount: Number(amount), category, note };
      const res = await axios.post('/expenses', payload);
      // call parent callback so it can refresh list/chart
      if (onAdded) onAdded(res.data);
      // clear form
      setAmount('');
      setCategory('other');
      setNote('');
    } catch (err) {
      console.error('Add expense failed:', err.response?.data || err.message);
      alert(err.response?.data?.message || 'Add failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8 }}>
      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        required
      />
      <input
        placeholder="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
      />
      <input
        placeholder="Note"
        value={note}
        onChange={e => setNote(e.target.value)}
      />
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Expense'}</button>
    </form>
  );
}
