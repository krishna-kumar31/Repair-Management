import { statusLabel } from '../utils/helpers.js';

export default function StatusPill({ status }) {
  const statusMap = {
    received: 'bg-yellow-400/15 text-yellow-300',
    diagnosis: 'bg-sky-400/15 text-sky-300',
    waiting: 'bg-violet-400/15 text-violet-300',
    repairing: 'bg-orange-400/15 text-orange-300',
    ready: 'bg-emerald-400/15 text-emerald-300',
    delivered: 'bg-slate-700/15 text-slate-200',
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${statusMap[status] || 'bg-slate-700/15 text-slate-200'}`}>
      {statusLabel(status)}
    </span>
  );
}
