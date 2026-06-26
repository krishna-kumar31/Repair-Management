import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCheck, Users, CheckCircle2, Phone, CalendarDays } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';

const loginCards = [
  { id: 'owner', title: 'Owner Login', subtitle: 'Full access for the shop owner', icon: ShieldCheck },
  { id: 'staff', title: 'Staff Login', subtitle: 'Staff access for repairs and tracking', icon: Users },
  { id: 'track', title: 'Customer Tracking', subtitle: 'Check repair status without login', icon: Phone },
];

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState('owner');
  const [showFields, setShowFields] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleMode = (id) => {
    setMode(id);
    setShowFields(id !== 'track');
    setAnimationKey((prev) => prev + 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mode === 'track') {
      navigate('/track');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const result = login({ username, password });
    if (result.success) {
      setTimeout(() => {
        navigate('/');
      }, 280);
    } else {
      setError(result.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-12 animate-pop">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900/80 text-sky-300 shadow-soft">
                <span className="text-lg font-bold">MT</span>
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white">Meenakshi Times and Mobiles</h1>
              <p className="max-w-md text-slate-400">Professional Mobile & Watch Repair Management System for fast, premium service.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {loginCards.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleMode(card.id)}
                    className={`rounded-3xl border p-5 text-left transition ${
                      mode === card.id ? 'border-sky-400/40 bg-slate-900/80 shadow-soft' : 'border-slate-800/80 bg-slate-950/70 hover:border-slate-500/70'
                    }`}
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="font-semibold text-slate-100">{card.title}</p>
                    <p className="mt-2 text-sm text-slate-400">{card.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-800/80 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">{mode === 'track' ? 'Customer Tracking' : 'Secure Login'}</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{mode === 'track' ? 'Enter service details' : 'Sign in to continue'}</h2>
            <div key={animationKey} className="mt-8 space-y-5 animate-pop">
              {showFields ? (
                <div className="space-y-5 animate-pop">
                  <label className="block text-sm text-slate-300">
                    Username
                    <input
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      className="mt-2 w-full rounded-3xl border border-slate-800/80 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                    />
                  </label>
                  <label className="block text-sm text-slate-300">
                    Password
                    <input
                      type="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="mt-2 w-full rounded-3xl border border-slate-800/80 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/80"
                    />
                  </label>
                </div>
              ) : (
                <p className="mt-4 text-sm leading-7 text-slate-400 animate-pop">No account required. Enter the service ID or customer phone number on the next page.</p>
              )}
              {error && <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-400"
            >
              {mode === 'track' ? 'Go to Tracking' : isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
