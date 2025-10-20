import { useState } from 'react';
import type { InvoiceInput, InvoiceStatus } from '../types/invoice';

interface Props {
  initial?: InvoiceInput;
  onSubmit: (data: InvoiceInput) => Promise<void> | void;
  submitting?: boolean;
}

const defaultValues: InvoiceInput = {
  clientName: '',
  clientEmail: '',
  amount: 0,
  status: 'pending',
  dueDate: new Date().toISOString().slice(0, 10)
};

export function InvoiceForm({ initial, onSubmit, submitting }: Props) {
  const [form, setForm] = useState<InvoiceInput>(initial ?? defaultValues);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await onSubmit({ ...form, amount: Number(form.amount), dueDate: new Date(form.dueDate).toISOString() });
    } catch (err: any) {
      setError(err?.message ?? 'Failed to submit');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      {error && <div className="p-2 rounded bg-red-100 text-red-800">{error}</div>}
      <div>
        <label className="block text-sm mb-1">Client Name</label>
        <input
          className="w-full border rounded px-3 py-2"
          value={form.clientName}
          onChange={(e) => setForm({ ...form, clientName: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-1">Client Email</label>
        <input
          className="w-full border rounded px-3 py-2"
          type="email"
          value={form.clientEmail}
          onChange={(e) => setForm({ ...form, clientEmail: e.target.value })}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Amount</label>
          <input
            className="w-full border rounded px-3 py-2"
            type="number"
            min={0}
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Status</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as InvoiceStatus })}
          >
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm mb-1">Due Date</label>
        <input
          className="w-full border rounded px-3 py-2"
          type="date"
          value={form.dueDate.slice(0, 10)}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          required
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
      >
        {submitting ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}


