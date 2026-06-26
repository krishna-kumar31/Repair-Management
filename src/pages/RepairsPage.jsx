import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2, Edit3 } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import StatusPill from '../components/StatusPill.jsx';

const repairFields = [
  { key: 'customerName', label: 'Customer Name', type: 'text' },
  { key: 'phone', label: 'Mobile Number', type: 'text' },
  { key: 'alternatePhone', label: 'Alternate Number', type: 'text' },
  { key: 'deviceType', label: 'Device Type', type: 'text' },
  { key: 'brand', label: 'Brand', type: 'text' },
  { key: 'model', label: 'Model', type: 'text' },
  { key: 'imei', label: 'IMEI / Serial Number', type: 'text' },
  { key: 'issueDescription', label: 'Issue Description', type: 'textarea' },
  { key: 'accessories', label: 'Accessories Received', type: 'text' },
  { key: 'password', label: 'Password / Pattern', type: 'text' },
  { key: 'amount', label: 'Estimated Cost', type: 'number' },
  { key: 'advance', label: 'Advance Paid', type: 'number' },
  { key: 'balance', label: 'Balance', type: 'number' },
  { key: 'dateReceived', label: 'Date Received', type: 'date' },
  { key: 'expectedDeliveryDate', label: 'Expected Delivery Date', type: 'date' },
  { key: 'technician', label: 'Assigned Technician', type: 'text' },
  { key: 'notes', label: 'Notes', type: 'textarea' },
];

export default function RepairsPage() {
  const { repairs, addRepair, updateRepair, deleteRepair, statusOptions, formatDate, formatCurrency } = useAppContext();
  const [search, setSearch] = useState('');
  const [activeRepair, setActiveRepair] = useState(null);
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    alternatePhone: '',
    deviceType: '',
    brand: '',
    model: '',
    imei: '',
    issueDescription: '',
    accessories: '',
    password: '',
    amount: '',
    advance: '',
    balance: '',
    dateReceived: new Date().toISOString().slice(0, 10),
    expectedDeliveryDate: new Date().toISOString().slice(0, 10),
    technician: '',
    notes: '',
    status: 'received',
  });

  const filteredRepairs = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return repairs;
    return repairs.filter((repair) =>
      [repair.serviceId, repair.customerName, repair.phone, repair.alternatePhone, repair.deviceType, repair.brand, repair.model, repair.imei]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [repairs, search]);

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setActiveRepair(null);
    setFormData({
      customerName: '',
      phone: '',
      alternatePhone: '',
      deviceType: '',
      brand: '',
      model: '',
      imei: '',
      issueDescription: '',
      accessories: '',
      password: '',
      amount: '',
      advance: '',
      balance: '',
      dateReceived: new Date().toISOString().slice(0, 10),
      expectedDeliveryDate: new Date().toISOString().slice(0, 10),
      technician: '',
      notes: '',
      status: 'received',
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (activeRepair) {
      updateRepair(activeRepair.id, formData);
    } else {
      addRepair(formData);
    }
    resetForm();
  };

  const handleEdit = (repair) => {
    setActiveRepair(repair);
    setFormData({
      customerName: repair.customerName || '',
      phone: repair.phone || '',
      alternatePhone: repair.alternatePhone || '',
      deviceType: repair.deviceType || '',
      brand: repair.brand || '',
      model: repair.model || '',
      imei: repair.imei || '',
      issueDescription: repair.issueDescription || '',
      accessories: repair.accessories || '',
      password: repair.password || '',
      amount: repair.amount || '',
      advance: repair.advance || '',
      balance: repair.balance || '',
      dateReceived: repair.dateReceived || '',
      expectedDeliveryDate: repair.expectedDeliveryDate || '',
      technician: repair.technician || '',
      notes: repair.notes || '',
      status: repair.status || 'received',
    });
  };

  return (
    <div className="space-y-8 animate-pop">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <section className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Service Records</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Repair job management</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by service ID, customer, brand..."
                className="rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              />
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {filteredRepairs.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/70 p-8 text-center text-slate-400">
                No repairs found. Use the form to add a new service record.
              </div>
            ) : (
              filteredRepairs.map((repair) => (
                <div key={repair.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-5 shadow-sm">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-slate-400">{repair.serviceId}</p>
                      <Link to={`/repairs/${repair.id}`} className="text-lg font-semibold text-white hover:text-sky-300">
                        {repair.customerName || 'Unnamed Customer'}
                      </Link>
                      <p className="mt-1 text-sm text-slate-400">{repair.brand} {repair.model} · {repair.deviceType}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusPill status={repair.status} />
                      <span className="rounded-3xl bg-slate-950/80 px-3 py-1 text-xs text-slate-400">{formatCurrency(repair.amount)}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
                    <span>Received: {formatDate(repair.dateReceived)}</span>
                    <span>Delivery: {formatDate(repair.expectedDeliveryDate)}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(repair)}
                        className="inline-flex items-center gap-2 rounded-3xl border border-slate-700/90 bg-slate-950/80 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-900"
                      >
                        <Edit3 className="h-4 w-4" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteRepair(repair.id)}
                        className="inline-flex items-center gap-2 rounded-3xl border border-rose-500/70 bg-rose-500/10 px-3 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Add / Edit Repair</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Service entry</h2>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400/80"
            >
              <Plus className="h-4 w-4" /> New
            </button>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {repairFields.map((field) => (
              <label key={field.key} className="block text-sm text-slate-300">
                <span className="font-medium text-slate-200">{field.label}</span>
                {field.type === 'textarea' ? (
                  <textarea
                    value={formData[field.key]}
                    onChange={(event) => handleInputChange(field.key, event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                    rows={3}
                  />
                ) : (
                  <input
                    type={field.type}
                    value={formData[field.key]}
                    onChange={(event) => handleInputChange(field.key, event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                  />
                )}
              </label>
            ))}
            <label className="block text-sm text-slate-300">
              <span className="font-medium text-slate-200">Repair Status</span>
              <select
                value={formData.status}
                onChange={(event) => handleInputChange('status', event.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
              >
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
              {activeRepair ? 'Update Repair' : 'Add Repair'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
