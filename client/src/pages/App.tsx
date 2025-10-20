import { useEffect, useMemo, useState } from 'react';
import { api } from '../utils/api';
import type { Invoice, InvoiceInput, InvoiceStatus } from '../types/invoice';
import { InvoiceForm } from '../components/InvoiceForm';

type View = 'dashboard' | 'create' | 'edit';

export function App() {
  const [view, setView] = useState<View>('dashboard');
  const [items, setItems] = useState<Invoice[]>([]);
  const [filter, setFilter] = useState<InvoiceStatus | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Invoice | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const params = filter === 'all' ? {} : { status: filter };
      const { data } = await api.get<Invoice[]>('/invoices', { params });
      setItems(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  function showNotice(text: string) {
    setNotice(text);
    setTimeout(() => setNotice(null), 2000);
  }

  const filteredLabel = useMemo(() => (filter === 'all' ? 'All' : filter), [filter]);

  async function onCreate(input: InvoiceInput) {
    await api.post('/invoices', input);
    setView('dashboard');
    showNotice('Invoice created');
    await load();
  }

  async function onUpdate(input: InvoiceInput) {
    if (!editing) return;
    await api.put(`/invoices/${editing.id}`, input);
    setView('dashboard');
    setEditing(null);
    showNotice('Invoice updated');
    await load();
  }

  async function onDelete(id: string) {
    await api.delete(`/invoices/${id}`);
    showNotice('Invoice deleted');
    await load();
  }

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Invoice App</h1>
          <nav className="space-x-2">
            <button className={`px-3 py-1 rounded ${view==='dashboard' ? 'bg-gray-200' : 'hover:bg-gray-100'}`} onClick={() => setView('dashboard')}>Dashboard</button>
            <button className={`px-3 py-1 rounded ${view==='create' ? 'bg-gray-200' : 'hover:bg-gray-100'}`} onClick={() => setView('create')}>Create</button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {notice && <div className="p-3 rounded bg-emerald-100 text-emerald-900">{notice}</div>}

        {view === 'dashboard' && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <label>Status:</label>
              <select className="border rounded px-3 py-2" value={filter} onChange={(e) => setFilter(e.target.value as any)}>
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="bg-white rounded border">
              <div className="p-3 border-b flex items-center justify-between">
                <h2 className="font-medium">Invoices · {filteredLabel}</h2>
                <button className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700" onClick={() => setView('create')}>New Invoice</button>
              </div>
              <div className="divide-y">
                {loading && <div className="p-4">Loading...</div>}
                {!loading && items.length === 0 && <div className="p-4">No invoices</div>}
                {items.map((inv) => (
                  <div key={inv.id} className="p-4 flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">{inv.clientName} • {inv.clientEmail}</div>
                      <div className="text-sm text-gray-600">Due: {new Date(inv.dueDate).toLocaleDateString()} · Status: {inv.status}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">${inv.amount.toFixed(2)}</span>
                      <button className="px-2 py-1 rounded hover:bg-gray-100" onClick={() => { setEditing(inv); setView('edit'); }}>Edit</button>
                      <button className="px-2 py-1 rounded hover:bg-red-50 text-red-700" onClick={() => onDelete(inv.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {view === 'create' && (
          <section className="space-y-4">
            <h2 className="text-lg font-semibold">Create Invoice</h2>
            <InvoiceForm onSubmit={onCreate} />
          </section>
        )}

        {view === 'edit' && editing && (
          <section className="space-y-4">
            <h2 className="text-lg font-semibold">Edit Invoice</h2>
            <InvoiceForm initial={{ clientName: editing.clientName, clientEmail: editing.clientEmail, amount: editing.amount, status: editing.status, dueDate: editing.dueDate }} onSubmit={onUpdate} />
          </section>
        )}
      </main>
    </div>
  );
}


