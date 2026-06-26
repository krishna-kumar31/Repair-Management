export const generateServiceId = () => `MTM-${Math.floor(100000 + Math.random() * 900000)}`;

export const formatCurrency = (value) => {
  const amount = Number(value || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getStatusOptions = () => [
  { value: 'received', label: 'Received', color: 'bg-yellow-400/20 text-yellow-300' },
  { value: 'diagnosis', label: 'Diagnosis', color: 'bg-sky-400/20 text-sky-300' },
  { value: 'waiting', label: 'Waiting for Parts', color: 'bg-violet-400/20 text-violet-300' },
  { value: 'repairing', label: 'Repairing', color: 'bg-orange-400/20 text-orange-300' },
  { value: 'ready', label: 'Ready for Pickup', color: 'bg-emerald-400/20 text-emerald-300' },
  { value: 'delivered', label: 'Delivered', color: 'bg-slate-700/20 text-slate-100' },
];

export const statusLabel = (status) => {
  const item = getStatusOptions().find((option) => option.value === status);
  return item?.label || status;
};
