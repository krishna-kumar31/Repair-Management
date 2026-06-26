import { useState } from 'react';
import { Search, AlertTriangle, Clock3, Smartphone, Tag, CalendarDays, MessageCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import StatusPill from '../components/StatusPill.jsx';

export default function StatusTrackingPage() {
  const [query, setQuery] = useState('');
  const [repair, setRepair] = useState(null);
  const [message, setMessage] = useState('');
  const { trackRepair, settings, formatDate, formatCurrency } = useAppContext();

  const handleSearch = (event) => {
    event.preventDefault();
    const result = trackRepair({ serviceId: query, phone: query });
    if (result) {
      setRepair(result);
      setMessage('');
    } else {
      setRepair(null);
      setMessage('No service record found for this ID or phone number.');
    }
  };

  return (
    <div className="space-y-8 py-6 animate-pop">
      <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customer Service Tracking</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Track your repair with Service ID or phone number</h1>
          </div>
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-4">
            <p className="text-sm text-slate-400">Contact us: {settings.phone}</p>
            <p className="text-sm text-slate-400">WhatsApp: {settings.whatsapp}</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="mt-8 mx-auto flex w-full max-w-xl flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center">
          <div className="flex-1 min-w-0">
            <label className="sr-only" htmlFor="search">Service ID or Phone</label>
            <input
              id="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Enter Service ID or Phone Number"
              className="w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-2 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
            <Search className="h-4 w-4" />
            Track Status
          </button>
        </form>
      </div>

      {message && (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-6 text-sm text-rose-200">
          <AlertTriangle className="mr-2 inline-block h-4 w-4" /> {message}
        </div>
      )}

      {repair && (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Service ID</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{repair.serviceId}</h2>
              </div>
              <StatusPill status={repair.status} />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customer</p>
                <p className="mt-3 text-lg font-semibold text-white">{repair.customerName || 'N/A'}</p>
                <p className="mt-1 text-sm text-slate-400">{repair.phone || 'Phone missing'}</p>
              </div>
              <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Device</p>
                <p className="mt-3 text-lg font-semibold text-white">{repair.deviceType || 'N/A'}</p>
                <p className="mt-1 text-sm text-slate-400">{repair.brand} {repair.model}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
                <div className="flex items-center gap-3 text-slate-400">
                  <Smartphone className="h-4 w-4" />
                  <p className="text-sm uppercase tracking-[0.3em]">Problem</p>
                </div>
                <p className="mt-3 text-sm text-slate-200">{repair.issueDescription || 'No issue description provided.'}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
                  <div className="flex items-center gap-3 text-slate-400">
                    <CalendarDays className="h-4 w-4" />
                    <p className="text-sm uppercase tracking-[0.3em]">Expected Delivery</p>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{formatDate(repair.expectedDeliveryDate)}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
                  <div className="flex items-center gap-3 text-slate-400">
                    <Tag className="h-4 w-4" />
                    <p className="text-sm uppercase tracking-[0.3em]">Balance</p>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{formatCurrency(repair.balance)}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Payment</p>
              <div className="mt-6 space-y-4 text-sm text-slate-400">
                <div className="flex items-center justify-between">
                  <span>Estimated Cost</span>
                  <span className="font-semibold text-white">{formatCurrency(repair.amount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Advance Paid</span>
                  <span className="font-semibold text-white">{formatCurrency(repair.advance)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/70 pt-3">
                  <span className="font-semibold text-slate-200">Balance Due</span>
                  <span className="font-semibold text-white">{formatCurrency(repair.balance)}</span>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Technician Notes</p>
              <p className="mt-4 text-sm leading-7 text-slate-200">{repair.notes || 'No notes have been added yet.'}</p>
            </div>
            <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
              <div className="flex items-center gap-3 text-slate-400">
                <Clock3 className="h-4 w-4" />
                <p className="text-sm uppercase tracking-[0.3em]">Status History</p>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-3xl bg-slate-900/70 p-4">
                  <p className="text-sm font-semibold text-white">{repair.status}</p>
                  <p className="mt-1 text-xs text-slate-400">Latest status update</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
