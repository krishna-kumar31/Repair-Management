import { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { ImageIcon, MapPin, Phone, MessageCircle, Palette, Mail } from 'lucide-react';

export default function SettingsPage() {
  const { settings, setSettings, isOwner } = useAppContext();
  const [form, setForm] = useState({ ...settings });
  const [status, setStatus] = useState('');

  const handleSave = (event) => {
    event.preventDefault();
    setSettings(form);
    setStatus('Settings saved successfully.');
    window.setTimeout(() => setStatus(''), 3200);
  };

  if (!isOwner) {
    return (
      <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-12 text-center text-slate-400 shadow-soft animate-pop">
        <p className="text-xl font-semibold text-white">Restricted Access</p>
        <p className="mt-4">Only the owner can change shop settings and branding details.</p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-soft animate-pop">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Shop Settings</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Update your repair shop profile</h1>
      </div>
      <form onSubmit={handleSave} className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-200">Shop Name</span>
          <input
            value={form.shopName}
            onChange={(event) => setForm((prev) => ({ ...prev, shopName: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-200">Owner Name</span>
          <input
            value={form.owner}
            onChange={(event) => setForm((prev) => ({ ...prev, owner: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <label className="block text-sm text-slate-300 sm:col-span-2">
          <span className="font-medium text-slate-200">Address</span>
          <input
            value={form.address}
            onChange={(event) => setForm((prev) => ({ ...prev, address: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-200">Contact Number</span>
          <input
            value={form.phone}
            onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-200">WhatsApp Number</span>
          <input
            value={form.whatsapp}
            onChange={(event) => setForm((prev) => ({ ...prev, whatsapp: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-200">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <label className="block text-sm text-slate-300 sm:col-span-2">
          <span className="font-medium text-slate-200">Receipt Footer</span>
          <textarea
            value={form.receiptFooter}
            onChange={(event) => setForm((prev) => ({ ...prev, receiptFooter: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
            rows={4}
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-200">Theme Color</span>
          <input
            value={form.themeColor}
            onChange={(event) => setForm((prev) => ({ ...prev, themeColor: event.target.value }))}
            className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
          />
        </label>
        <div className="sm:col-span-2">
          <button className="inline-flex items-center gap-2 rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
            Save Settings
          </button>
          {status && <p className="mt-3 text-sm text-emerald-300">{status}</p>}
        </div>
      </form>
    </div>
  );
}
