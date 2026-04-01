import { useEffect, useState } from 'react';
import { EndpointCard } from '@/components/ui/EndpointCard';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LoadingPanel, ErrorPanel } from '@/components/ui/StatePanels';
import { formatCurrency, formatDateTime, formatPercent } from '@/lib/formatters';
import { getErrorMessage } from '@/lib/errors';
import { useBestMarketEvents, useMarketEvents } from '@/features/market/useMarketQueries';

export function MarketEventsPage() {
  const [page, setPage] = useState(1);
  const bestEventsQuery = useBestMarketEvents();
  const eventsQuery = useMarketEvents(page, 10);
 useEffect(() => {
    console.log('bestEventsQuery', bestEventsQuery);
  }, [bestEventsQuery]);
  
  if (bestEventsQuery.isLoading && eventsQuery.isLoading) {
    return <LoadingPanel title="Loading market events..." />;
  }

  if (bestEventsQuery.isError || eventsQuery.isError) {
    return (
      <ErrorPanel
        title="Market events could not be loaded"
        body={getErrorMessage(bestEventsQuery.error ?? eventsQuery.error, 'Check the backend service.')}
      />
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Market Events"
        badge="Volume + price spikes"
        title="Monitor notable market events and best movers"
        description="This screen combines the live best-event endpoint with the paginated event archive so the dashboard can serve both scanning and review workflows."
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        <EndpointCard
          title="Best market events"
          endpoint="/bestMarketEvents/"
          description="Live movers detected from the Binance analyzer. Useful as a scanner panel on the dashboard."
        >
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.24em] text-muted">
                <tr>
                  <th className="pb-4">Symbol</th>
                  <th className="pb-4">Price</th>
                  <th className="pb-4">Price Rate</th>
                  <th className="pb-4">ATR %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke">
                {(bestEventsQuery.data ?? []).map((event) => (
                  <tr key={`${event.symbol}-${event.event_timestamp}`}>
                    <td className="py-4 font-medium">{event.symbol}</td>
                    <td className="py-4">{formatCurrency(event.close)}</td>
                    <td className="py-4">{formatPercent(event.price_rate ?? 0)}</td>
                    <td className="py-4">{formatPercent(event.atr_pct ?? 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </EndpointCard>

        <EndpointCard
          title="Design note"
          endpoint="Dashboard use"
          description="The scanner cards here are intentionally simple so you can later combine them with watchlists, bookmarks, and alert actions."
        >
          <div className="space-y-4 rounded-3xl border border-dashed border-stroke bg-slate-50/70 p-5 text-sm leading-6 text-muted">
            <p>Useful next step: add favorite symbols and a quick route from a row directly into the trend-level graph using the same symbol.</p>
            <p>Useful next step: persist selected timeframes and thresholds so you can compare events under one consistent trading plan.</p>
          </div>
        </EndpointCard>
      </div>

      <EndpointCard
        title="Event archive"
        endpoint="/marketEvents/"
        description="Paginated history from the database. This is useful for validating what the system recorded over time."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.24em] text-muted">
              <tr>
                <th className="pb-4">Symbol</th>
                <th className="pb-4">Event Time</th>
                <th className="pb-4">Close</th>
                <th className="pb-4">Price Rate</th>
                <th className="pb-4">ATR %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke">
              {(eventsQuery.data?.items ?? []).map((event) => (
                <tr key={`${event.id ?? event.symbol}-${event.event_timestamp}`}>
                  <td className="py-4 font-medium">{event.symbol}</td>
                  <td className="py-4">{formatDateTime(event.event_timestamp)}</td>
                  <td className="py-4">{formatCurrency(event.close)}</td>
                  <td className="py-4">{formatPercent(event.price_rate ?? 0)}</td>
                  <td className="py-4">{formatPercent(event.atr_pct ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-muted">
            Page {eventsQuery.data?.page ?? page} of{' '}
            {eventsQuery.data ? Math.max(1, Math.ceil(eventsQuery.data.total / eventsQuery.data.limit)) : 1}
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1}>
              Previous
            </Button>
            <Button
              variant="secondary"
              onClick={() => setPage((value) => value + 1)}
              disabled={Boolean(eventsQuery.data && page * eventsQuery.data.limit >= eventsQuery.data.total)}
            >
              Next
            </Button>
          </div>
        </div>
      </EndpointCard>
    </div>
  );
}
