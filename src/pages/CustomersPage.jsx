import { useMemo, useState } from 'react';
import { Search, Edit3, User, Phone, ClipboardList } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';

export default function CustomersPage() {
  const { customers, updateCustomer } = useAppContext();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', alternatePhone: '', device: '', brand: '', model: '', replacement: '' });

  const filteredCustomers = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return customers;
    return customers.filter((customer) =>
      [customer.name, customer.phone, customer.alternatePhone, customer.serviceId, customer.device, customer.brand, customer.model, customer.replacement]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [customers, search]);

  const handleEdit = (customer) => {
    setEditing(customer);
    setFormData({
      name: customer.name || '',
      phone: customer.phone || '',
      alternatePhone: customer.alternatePhone || '',
      device: customer.device || '',
      brand: customer.brand || '',
      model: customer.model || '',
      replacement: customer.replacement || '',
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!editing) return;
    updateCustomer(editing.id, { ...formData });
    setEditing(null);
  };

  return (
    <div className="space-y-8 animate-pop">
      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customer Database</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Search & edit customer records</h2>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <Search className="h-4 w-4 flex-shrink-0 text-slate-400" />
            <div className="flex-1 min-w-0">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search customers or service ID"
                autoComplete="off"
                spellCheck="false"
                className="w-full min-w-[240px] max-w-full truncate overflow-hidden whitespace-nowrap rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          {filteredCustomers.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/70 p-8 text-center text-slate-400">
              No customer records found.
            </div>
          ) : (
            filteredCustomers.map((customer) => (
              <div key={customer.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-5 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{customer.serviceId}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{customer.name || 'Unknown'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEdit(customer)}
                    className="inline-flex items-center gap-2 rounded-3xl border border-slate-700/90 bg-slate-950/80 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400/80"
                  >
                    <Edit3 className="h-4 w-4" /> Edit
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-slate-400">
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="font-medium text-slate-200">Mobile</p>
                    <p className="mt-2">{customer.phone}</p>
                    <p className="mt-1 text-slate-500">Alternate: {customer.alternatePhone || '-'}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="font-medium text-slate-200">Device</p>
                    <p className="mt-2">{customer.device || '-'}</p>
                    <p className="mt-1 text-slate-500">{customer.brand} {customer.model}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="font-medium text-slate-200">Replacement</p>
                    <p className="mt-2 text-slate-200">{customer.replacement || '-'}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {editing && (
        <section className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Edit Customer</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Update contact details</h2>
            </div>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-3xl border border-slate-700/90 bg-slate-900/80 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500"
            >
              Cancel
            </button>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Name</span>
              <input
                value={formData.name}
                onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Phone</span>
              <input
                value={formData.phone}
                onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Alternate Phone</span>
              <input
                value={formData.alternatePhone}
                onChange={(event) => setFormData((prev) => ({ ...prev, alternatePhone: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Device</span>
              <input
                value={formData.device}
                onChange={(event) => setFormData((prev) => ({ ...prev, device: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Brand / Model</span>
              <input
                value={formData.brand}
                onChange={(event) => setFormData((prev) => ({ ...prev, brand: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                placeholder="Brand"
              />
              <input
                value={formData.model}
                onChange={(event) => setFormData((prev) => ({ ...prev, model: event.target.value }))}
                className="mt-3 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                placeholder="Model"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Replacement</span>
              <input
                value={formData.replacement}
                onChange={(event) => setFormData((prev) => ({ ...prev, replacement: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                placeholder="Replacement item or part"
              />
            </label>
            <div className="sm:col-span-2 flex justify-end">
              <button className="inline-flex items-center gap-2 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
                <Edit3 className="h-4 w-4" /> Save Changes
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
