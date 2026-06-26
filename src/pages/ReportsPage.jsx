import { useMemo } from 'react';
import { BarChart3, Clock3, CalendarDays, PackageOpen, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import StatusPill from '../components/StatusPill.jsx';

export default function ReportsPage() {
  const { repairs, formatCurrency, isOwner } = useAppContext();

  if (!isOwner) {
    return (
      <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-12 text-center text-slate-400 shadow-soft animate-pop">
        <p className="text-xl font-semibold text-white">Access Denied</p>
        <p className="mt-4">Revenue reports and full reporting are reserved for the owner.</p>
      </div>
    );
  }

  const reportData = useMemo(() => {
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);
    const month = today.getMonth();

    const summary = {
      today: 0,
      weekly: 0,
      monthly: 0,
      pending: 0,
      delivered: 0,
      revenue: 0,
    };

    repairs.forEach((repair) => {
      const createdAt = new Date(repair.createdAt);
      if (createdAt.toDateString() === today.toDateString()) summary.today += 1;
      if (createdAt >= sevenDaysAgo && createdAt <= today) summary.weekly += 1;
      if (createdAt.getMonth() === month && createdAt.getFullYear() === today.getFullYear()) summary.monthly += 1;
      if (['received', 'diagnosis', 'waiting', 'repairing'].includes(repair.status)) summary.pending += 1;
      if (repair.status === 'delivered') summary.delivered += 1;
      summary.revenue += Number(repair.amount || 0);
    });

    return summary;
  }, [repairs]);

  const recentRepairs = repairs.slice(0, 6);

  return (
    <div className="space-y-8 animate-pop">
      <section className="grid gap-6 xl:grid-cols-3">
        {[
          { value: reportData.today, label: "Today's Repairs", icon: Clock3 },
          { value: reportData.weekly, label: 'Weekly Repairs', icon: CalendarDays },
          { value: reportData.monthly, label: 'Monthly Repairs', icon: BarChart3 },
          { value: reportData.pending, label: 'Pending Repairs', icon: PackageOpen },
          { value: reportData.delivered, label: 'Delivered Repairs', icon: CheckCircle2 },
          { value: formatCurrency(reportData.revenue), label: 'Revenue Summary', icon: TrendingUp },
        ].map((item) => (
          <div key={item.label} className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
              </div>
              <item.icon className="h-6 w-6 text-sky-300" />
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Service activity</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Recent services and status overview</h2>
          <div className="mt-6 space-y-4">
            {recentRepairs.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/70 p-8 text-center text-slate-400">
                There are no recent service records yet.
              </div>
            ) : (
              recentRepairs.map((repair) => (
                <div key={repair.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-400">{repair.serviceId}</p>
                      <p className="font-semibold text-white">{repair.customerName || 'Customer'}</p>
                    </div>
                    <StatusPill status={repair.status} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{repair.brand} {repair.model}</p>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Deliveries & revenue</p>
          <div className="mt-6 space-y-4 text-sm text-slate-400">
            <div className="rounded-3xl bg-slate-900/70 p-5">
              <p className="font-medium text-white">Pending jobs</p>
              <p className="mt-2">{reportData.pending} active repairs waiting for completion.</p>
            </div>
            <div className="rounded-3xl bg-slate-900/70 p-5">
              <p className="font-medium text-white">Delivered today</p>
              <p className="mt-2">{reportData.delivered} repairs marked as delivered.</p>
            </div>
            <div className="rounded-3xl bg-slate-900/70 p-5">
              <p className="font-medium text-white">Revenue snapshot</p>
              <p className="mt-2">Total estimated revenue: {formatCurrency(reportData.revenue)}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
