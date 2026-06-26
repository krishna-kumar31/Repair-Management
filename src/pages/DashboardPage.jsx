import { ArrowUpRight, Clock3, DollarSign, Package, PackageOpen, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import StatusPill from '../components/StatusPill.jsx';

export default function DashboardPage() {
  const { summary, repairs, formatCurrency, isOwner } = useAppContext();

  const stats = [
    { label: 'Total Repairs', key: 'totalRepairs', icon: Package },
    { label: 'Pending', key: 'pending', icon: Clock3 },
    { label: 'Ready', key: 'ready', icon: PackageOpen },
    { label: 'Delivered', key: 'delivered', icon: Sparkles },
    { label: "Today's Repairs", key: 'todayRepairs', icon: ArrowUpRight },
    { label: 'Monthly Repairs', key: 'monthlyRepairs', icon: ArrowUpRight },
    ...(isOwner ? [{ label: 'Revenue', key: 'revenue', icon: DollarSign, format: true }] : []),
  ];

  return (
    <div className="space-y-8 animate-pop">
      <section className="grid gap-6 xl:grid-cols-3">
        {stats.map((item) => (
          <div key={item.key} className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                <p className="mt-4 text-3xl font-semibold text-white">
                  {item.format ? formatCurrency(summary[item.key]) : summary[item.key]}
                </p>
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300">
                <item.icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Recent Repairs</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Latest Service Jobs</h2>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {summary.recentRepairs.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/70 p-8 text-center text-slate-400">
                No repairs available yet. Add your first service record to begin tracking.
              </div>
            ) : (
              summary.recentRepairs.map((repair) => (
                <div key={repair.id} className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-400">{repair.serviceId}</p>
                      <p className="text-lg font-semibold text-white">{repair.customerName || 'Unknown Customer'}</p>
                    </div>
                    <StatusPill status={repair.status} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
                    <span>{repair.deviceType || 'Device not set'}</span>
                    <span>{repair.brand || ''} {repair.model || ''}</span>
                    <span>{formatCurrency(repair.amount)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Repair workflow</p>
          <div className="mt-6 space-y-4 rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
            <div className="grid gap-3">
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
                <span className="text-sm text-slate-300">Received</span>
                <span className="font-semibold text-slate-100">{summary.counts.received}</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
                <span className="text-sm text-slate-300">Diagnosis</span>
                <span className="font-semibold text-slate-100">{summary.counts.diagnosis}</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
                <span className="text-sm text-slate-300">Waiting for Parts</span>
                <span className="font-semibold text-slate-100">{summary.counts.waiting}</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
                <span className="text-sm text-slate-300">Repairing</span>
                <span className="font-semibold text-slate-100">{summary.counts.repairing}</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
                <span className="text-sm text-slate-300">Ready</span>
                <span className="font-semibold text-slate-100">{summary.counts.ready}</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
                <span className="text-sm text-slate-300">Delivered</span>
                <span className="font-semibold text-slate-100">{summary.counts.delivered}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
