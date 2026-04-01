import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TrendChart } from '@/components/charts/TrendChart';
import { Field, Input, Select } from '@/components/ui/Fields';
import { EndpointCard } from '@/components/ui/EndpointCard';
import { EmptyPanel, ErrorPanel, LoadingPanel } from '@/components/ui/StatePanels';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatCurrency, formatDateTime } from '@/lib/formatters';
import { getErrorMessage } from '@/lib/errors';
import { normalizeTrend, trendMeta } from '@/lib/trend';
import { TrendSummary } from '@/features/trend/TrendSummary';
import { useTrendLabels } from '@/features/trend/useTrendLabels';

const timeFrameOptions = ['1m', '5m', '15m', '1h', '4h'];

export function TrendLevelsPage() {
  const [draftSymbol, setDraftSymbol] = useState('BTC');
  const [draftTimeFrame, setDraftTimeFrame] = useState('15m');
  const [symbol, setSymbol] = useState('BTC');
  const [timeFrame, setTimeFrame] = useState('15m');
  const trendQuery = useTrendLabels(symbol, timeFrame);

  const normalizedRows = useMemo(
    () =>
      (trendQuery.data ?? []).map((item) => {
        const trend = normalizeTrend(item.trend);

        return {
          ...item,
          trend,
          trendLabel: trendMeta[trend].label,
        };
      }),
    [trendQuery.data],
  );

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Trend Labels"
        badge="Primary chart view"
        title="Track entry context from market trend labels"
        description="This page turns `/marketTrendLabel/` into a trading view: last 25 closes, current regime, and fresh flips into uptrend or downtrend that can be used as entry context."
      />

      <EndpointCard
        title="Trend label controls"
        endpoint="/marketTrendLabel/"
        description="Query the backend by symbol and timeframe, then render the latest labeled candles as a chart-ready trading panel."
      >
        <form
          className="grid gap-4 md:grid-cols-[1fr,180px,auto]"
          onSubmit={(event) => {
            event.preventDefault();
            setSymbol(draftSymbol.trim().toUpperCase());
            setTimeFrame(draftTimeFrame);
          }}
        >
          <Field label="Symbol" helper="Use Binance-style pairs such as BTCUSDT or ETHUSDT.">
            <Input value={draftSymbol} onChange={(event) => setDraftSymbol(event.target.value)} />
          </Field>
          <Field label="Time frame">
            <Select value={draftTimeFrame} onChange={(event) => setDraftTimeFrame(event.target.value)}>
              {timeFrameOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <Button type="submit" className="w-full md:w-auto">
              Refresh chart
            </Button>
          </div>
        </form>
      </EndpointCard>

      {trendQuery.isLoading ? <LoadingPanel title="Loading trend labels..." /> : null}
      {trendQuery.isError ? (
        <ErrorPanel
          title="Trend labels could not be loaded"
          body={getErrorMessage(
            trendQuery.error,
            'Check the backend service, symbol format, and CORS configuration.',
          )}
        />
      ) : null}
      {!trendQuery.isLoading && !trendQuery.isError && normalizedRows.length === 0 ? (
        <EmptyPanel
          title="No trend rows were returned"
          body="The endpoint responded without usable data for this symbol and timeframe."
        />
      ) : null}

      {!trendQuery.isLoading && !trendQuery.isError && normalizedRows.length > 0 ? (
        <>
          <TrendSummary data={normalizedRows} />
          <TrendChart data={normalizedRows} />

          <EndpointCard
            title="Recent labeled candles"
            endpoint="Trend labels payload"
            description="Raw endpoint rows remain visible below the chart so you can validate what the model returned before acting on it."
          >
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.24em] text-muted">
                  <tr>
                    <th className="pb-4">Timestamp</th>
                    <th className="pb-4">Close</th>
                    <th className="pb-4">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stroke">
                  {normalizedRows.map((row) => (
                    <tr key={row.timestamp}>
                      <td className="py-4">{formatDateTime(row.timestamp)}</td>
                      <td className="py-4 font-medium">{formatCurrency(row.close)}</td>
                      <td className="py-4">
                        <Badge tone={trendMeta[row.trend].tone}>
                          {row.trendLabel}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EndpointCard>
        </>
      ) : null}
    </div>
  );
}
