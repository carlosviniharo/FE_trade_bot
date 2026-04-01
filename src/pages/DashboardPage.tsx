import { ArrowRight, CandlestickChart, Layers3, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EndpointCard } from '@/components/ui/EndpointCard';
import { Panel } from '@/components/ui/Panel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatCard } from '@/components/ui/StatCard';
import { dashboardTemplates } from '@/data/dashboardTemplates';
import { navigationItems } from '@/data/navigation';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* <Panel className="panel-grid overflow-hidden p-8 md:p-10">
        <div className="grid gap-10 xl:grid-cols-[1.25fr,0.95fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Control Room"
              badge="Scalable React + Tailwind shell"
              title="Crypto operator dashboard for your backend intelligence"
              description="The UI is organized by endpoint capability, not by one-off pages. That makes it straightforward to add new backend modules, surface new model outputs, and keep the trading workflow coherent."
            />
            <div className="flex flex-wrap gap-3">
              <Link
                to="/trend-levels"
                className="inline-flex h-12 items-center gap-2 rounded-2xl bg-copy px-5 text-sm font-semibold text-white transition hover:bg-copy/90"
              >
                Open trend graph
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/support-resistance"
                className="inline-flex h-12 items-center gap-2 rounded-2xl bg-accentSoft px-5 text-sm font-semibold text-accent transition hover:bg-accentSoft/80"
              >
                Review support and resistance
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              label="Primary Screen"
              value="Trend Levels"
              helper="Designed first for charting entries from `/marketTrendLabel/`."
              tone="success"
            />
            <StatCard
              label="Data Modules"
              value="6 endpoints"
              helper="Current screens cover trend, ATR, market events, sentiment, messaging, and XGBoost zones."
              tone="accent"
            />
            <StatCard
              label="Future Ready"
              value="Template cards"
              helper="Prebuilt placeholders make it easier to add watchlists, alert streams, and model health later."
              tone="warning"
            />
            <StatCard
              label="Project Shape"
              value="Separate app"
              helper="The frontend lives under `trade-bot-ui/`, separate from the Python backend under `app/`."
            />
          </div>
        </div>
      </Panel> */}

      <div className="grid gap-6 xl:grid-cols-[1.3fr,0.9fr]">
        <EndpointCard
          title="Implemented frontend routes"
          endpoint="FastAPI backend"
          description="Each page mirrors a backend capability and shares the same API client, query caching, and visual language."
        >
          <div className="grid gap-3 md:grid-cols-2">
            {navigationItems
              .filter((item) => item.to !== '/')
              .map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-3xl border border-stroke bg-slate-50/70 p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white"
                  >
                    <div className="mb-4 inline-flex rounded-2xl bg-accentSoft p-3 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                  </Link>
                );
              })}
          </div>
        </EndpointCard>

        <Panel className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Suggested Modules</p>
            <h2 className="font-display text-2xl font-semibold">Templates you will likely want next</h2>
            <p className="text-sm leading-6 text-muted">
              These are starter ideas based on the backend you described. They are already represented here so the dashboard can expand without changing its layout strategy.
            </p>
          </div>
          <div className="space-y-3">
            {dashboardTemplates.map((item, index) => {
              const iconMap = [CandlestickChart, Layers3, Radio, ArrowRight];
              const Icon = iconMap[index] ?? Layers3;

              return (
                <div key={item.title} className="rounded-3xl border border-stroke bg-slate-50/80 p-5">
                  <div className="mb-3 inline-flex rounded-2xl bg-copy p-3 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">{item.status}</p>
                    <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                    <p className="text-sm leading-6 text-muted">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}
