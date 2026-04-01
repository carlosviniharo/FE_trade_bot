import { Sparkles } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { navigationItems } from '@/data/navigation';
import { cn } from '@/lib/cn';

export function AppShell() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1600px] gap-6 p-4 md:grid-cols-[280px,1fr] md:p-6">
        <aside className="panel panel-grid sticky top-6 hidden h-[calc(100vh-3rem)] flex-col overflow-hidden p-5 md:flex">
          <div className="rounded-3xl bg-copy px-5 py-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Trade Bot</p>
                <h1 className="font-display text-2xl font-bold">Robo Quant</h1>
              </div>
            </div>
            {/* <p className="mt-5 text-sm leading-6 text-white/70">
              Built around your Binance ingestion, support and resistance modeling, and trend labels.
            </p> */}
          </div>

          <nav className="mt-6 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-4 rounded-2xl px-4 py-4 transition',
                      isActive
                        ? 'bg-copy text-white'
                        : 'bg-panel/70 text-copy hover:bg-accentSoft hover:text-accent',
                    )
                  }
                >
                  <div className="rounded-2xl bg-black/5 p-3 transition group-hover:bg-white/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-xs text-current/65">{item.description}</p>
                  </div>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        <main className="space-y-6">
          <div className="space-y-4 md:hidden">
            <div className="panel flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">Trade Bot</p>
                <h1 className="font-display text-xl font-bold">Operator UI</h1>
              </div>
              <div className="rounded-2xl bg-accentSoft px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                Mobile Nav
              </div>
            </div>
            <div className="panel overflow-x-auto px-3 py-3">
              <div className="flex gap-3">
                {navigationItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-medium transition',
                        isActive ? 'bg-copy text-white' : 'bg-slate-100 text-copy',
                      )
                    }
                  >
                    {item.title}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
