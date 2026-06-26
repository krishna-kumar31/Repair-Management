import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Printer, CalendarDays, Phone, CheckCircle2, Info, Tag, CreditCard } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import StatusPill from '../components/StatusPill.jsx';

export default function RepairDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { repairs, settings, formatDate, formatCurrency, statusOptions } = useAppContext();

  const repair = useMemo(() => repairs.find((item) => item.id === id), [id, repairs]);
  if (!repair) {
    return (
      <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-10 text-center text-slate-400 shadow-soft">
        <p className="text-xl font-semibold text-white">Repair record not found.</p>
        <button onClick={() => navigate('/repairs')} className="mt-6 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
          Go Back to Repairs
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-pop">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 rounded-3xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-sky-400/80">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
          <Printer className="h-4 w-4" /> Print Receipt
        </button>
      </div>

      <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 border-b border-slate-800/90 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Service Detail</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">{repair.serviceId}</h1>
            <StatusPill status={repair.status} />
          </div>
          <div className="space-y-1 text-right text-sm text-slate-400">
            <p>{settings.shopName}</p>
            <p>{settings.phone} · {settings.whatsapp}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customer Info</p>
            <p className="mt-4 text-lg font-semibold text-white">{repair.customerName || 'Unknown'}</p>
            <p className="mt-2 text-sm text-slate-400">{repair.phone}</p>
            <p className="mt-2 text-sm text-slate-400">{repair.alternatePhone || 'Alternate phone not set'}</p>
          </div>
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Device Info</p>
            <p className="mt-4 text-lg font-semibold text-white">{repair.brand} {repair.model}</p>
            <p className="mt-2 text-sm text-slate-400">{repair.deviceType}</p>
            <p className="mt-2 text-sm text-slate-400">IMEI / S/N: {repair.imei || 'N/A'}</p>
          </div>
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Payment</p>
            <p className="mt-4 text-lg font-semibold text-white">{formatCurrency(repair.amount)}</p>
            <p className="mt-2 text-sm text-slate-400">Advance: {formatCurrency(repair.advance)}</p>
            <p className="mt-2 text-sm text-slate-400">Balance: {formatCurrency(repair.balance)}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-slate-400">
              <Info className="h-4 w-4" />
              <p className="uppercase tracking-[0.3em] text-xs">Issue</p>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-200">{repair.issueDescription || 'No issue description'}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Received</p>
                <p className="mt-2 text-sm text-slate-200">{formatDate(repair.dateReceived)}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Pickup</p>
                <p className="mt-2 text-sm text-slate-200">{formatDate(repair.expectedDeliveryDate)}</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-slate-400">
              <MessageCircle className="h-4 w-4" />
              <p className="uppercase tracking-[0.3em] text-xs">Notes</p>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-200">{repair.notes || 'No notes available'}</p>
            <div className="mt-6 rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-400">
              <p><span className="font-semibold text-slate-200">Technician:</span> {repair.technician || 'Unassigned'}</p>
              <p className="mt-2"><span className="font-semibold text-slate-200">Accessories:</span> {repair.accessories || 'None listed'}</p>
              <p className="mt-2"><span className="font-semibold text-slate-200">Password/Pattern:</span> {repair.password || 'Not provided'}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-800/90 bg-slate-900/70 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Receipt</p>
          <div className="mt-6 space-y-3 text-sm text-slate-400">
            <p>{settings.shopName} · {settings.address}</p>
            <p>Contact: {settings.phone} · WhatsApp: {settings.whatsapp}</p>
            <p>Terms: {settings.receiptFooter}</p>
            <p className="font-semibold text-slate-200">Please present this receipt when collecting your device.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
