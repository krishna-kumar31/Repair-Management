import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Home, Monitor, ClipboardList, Users, Settings, FileText, Search, Menu, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';

const links = [
  { label: 'Dashboard', path: '/', icon: Home },
  { label: 'Repairs', path: '/repairs', icon: ClipboardList },
  { label: 'Customers', path: '/customers', icon: Users },
  { label: 'Reports', path: '/reports', icon: FileText },
];

export default function Layout() {
  const { auth, settings, logout, isOwner } = useAppContext();
  const [openNav, setOpenNav] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="lg:flex lg:min-h-screen">
        <aside className="hidden lg:block w-full max-w-xs border-r border-slate-800/80 glass-panel lg:min-h-screen lg:w-72 shadow-premium">
          <div className="flex items-center gap-3 border-b border-slate-800/70 px-6 py-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-sky-500/10 text-sky-300 shadow-[0_18px_55px_rgba(14,165,233,0.12)]">
              <span className="text-lg font-bold">MT</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{settings.shopName}</p>
              <p className="text-xs text-slate-500">{settings.owner}</p>
            </div>
          </div>
          <nav className="space-y-2 px-4 py-5">
            {links.map((item) => {
              if (item.path === '/reports' && !isOwner) return null;
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-[1.5rem] px-4 py-3 text-sm font-semibold transition ${
                      isActive ? 'bg-slate-800/90 text-white shadow-soft' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
            <Link
              to="/track"
              className="group flex items-center gap-3 rounded-[1.5rem] px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100"
            >
              <Search className="h-4 w-4" />
              Track Service
            </Link>
          </nav>
          <div className="mt-auto px-6 pb-6 pt-4">
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="flex w-full items-center justify-center gap-2 rounded-[1.5rem] bg-sky-500/15 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-sky-500/25"
            >
              <LogOut className="h-4 w-4 text-sky-300" />
              Sign Out
            </button>
            <div className="mt-5 rounded-[1.75rem] border border-slate-800/80 bg-slate-900/60 p-4 text-sm text-slate-400 shadow-soft">
              <p className="font-semibold text-slate-100">Logged in as</p>
              <p>{auth.user?.label}</p>
              <p className="mt-2 text-xs text-slate-500">{isOwner ? 'Full access' : 'Assistive mode'}</p>
            </div>
          </div>
        </aside>

        <div className="lg:hidden border-b border-slate-800/80 bg-slate-950/95 px-4 py-4 backdrop-blur-3xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setOpenNav(!openNav)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800/90 bg-slate-900/80 text-slate-100 transition hover:bg-slate-800"
              >
                {openNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{settings.shopName}</p>
                <p className="text-xs text-slate-500">{settings.owner}</p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="inline-flex items-center gap-2 rounded-[1.5rem] bg-slate-900/90 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
            >
              <LogOut className="h-4 w-4 text-slate-200" />
              Sign Out
            </button>
          </div>
          {openNav && (
            <nav className="mt-4 space-y-2 rounded-3xl border border-slate-800/90 bg-slate-900/90 p-4 shadow-soft">
              {links.map((item) => {
                if (item.path === '/reports' && !isOwner) return null;
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setOpenNav(false)}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}
              <Link
                to="/track"
                onClick={() => setOpenNav(false)}
                className="group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100"
              >
                <Search className="h-4 w-4" />
                Track Service
              </Link>
            </nav>
          )}
        </div>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-sky-400/70">Premium Repair Management</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white">Welcome back, {auth.user?.label}</h1>
              </div>
              <div className="rounded-[1.75rem] border border-slate-800/80 bg-slate-900/70 px-5 py-4 text-sm text-slate-300 shadow-soft">
                <p className="text-slate-400">Current plan</p>
                <p className="mt-1 font-semibold text-white">Pro service dashboard</p>
              </div>
            </div>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
