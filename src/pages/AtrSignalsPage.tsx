import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EndpointCard } from '@/components/ui/EndpointCard';
import { Field, Input } from '@/components/ui/Fields';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ErrorPanel, LoadingPanel } from '@/components/ui/StatePanels';
import { getErrorMessage } from '@/lib/errors';
import { formatNumber, formatPercent } from '@/lib/formatters';
import { useAtr } from '@/features/market/useMarketQueries';

export function AtrSignalsPage() {
  const [draftSymbol, setDraftSymbol] = useState('BTC');
  const [symbol, setSymbol] = useState('BTC');
  const atrQuery = useAtr(symbol);
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="ATR Signals"
        badge="Volatility module"
        title="Review ATR values and above-mean volatility"
        description="The ATR screen is compact by design so it can later be embedded into a symbol drawer, watchlist row, or entry checklist."
      />

      <EndpointCard
        title="ATR request"
        endpoint="/getAtrBySymbol/"
        description="Query volatility metrics across the timeframes returned by the backend."
      >
        <form
          className="grid gap-4 md:grid-cols-[1fr,auto]"
          onSubmit={(event) => {
            event.preventDefault();
            setSymbol(draftSymbol.trim().toUpperCase());
          }}
        >
          <Field label="Symbol">
            <Input value={draftSymbol} onChange={(event) => setDraftSymbol(event.target.value)} />
          </Field>
          <div className="flex items-end">
            <Button type="submit">Refresh ATR</Button>
          </div>
        </form>
      </EndpointCard>

      {atrQuery.isLoading ? <LoadingPanel title="Loading ATR metrics..." /> : null}
      {atrQuery.isError ? (
        <ErrorPanel
          title="ATR metrics could not be loaded"
          body={getErrorMessage(atrQuery.error, 'Check the backend service and symbol format.')}
        />
      ) : null}
 
      {!atrQuery.isLoading && !atrQuery.isError && atrQuery.data ? (
        <div className="grid gap-4 lg:grid-cols-3">
          {atrQuery.data.atr_results.map((item) => (
            <EndpointCard
              key={item.timeframe}
              title={item.timeframe}
              endpoint="ATR result"
              description="ATR output for one timeframe."
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-3xl bg-slate-50/80 p-4">
                  <span className="text-sm text-muted">ATR</span>
                  <span className="font-display text-2xl font-semibold">{formatNumber(item.atr, 4)}</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-slate-50/80 p-4">
                  <span className="text-sm text-muted">ATR %</span>
                  <span className="font-display text-2xl font-semibold">{formatPercent(item.atr_pct, 2)}</span>
                </div>
                <Badge tone={item.atr_above_mean ? 'success' : 'warning'}>
                  {item.atr_above_mean ? 'Above mean volatility' : 'Below mean volatility'}
                </Badge>
              </div>
            </EndpointCard>
          ))}
        </div>
      ) : null}
    </div>
  );
}
