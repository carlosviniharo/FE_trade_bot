import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { EndpointCard } from '@/components/ui/EndpointCard';
import { Field, Input, Select } from '@/components/ui/Fields';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatCard } from '@/components/ui/StatCard';
import { ErrorPanel, LoadingPanel } from '@/components/ui/StatePanels';
import { getErrorMessage } from '@/lib/errors';
import { formatCurrency, formatDateTime, formatNumber, formatPercent } from '@/lib/formatters';
import { usePrediction } from '@/features/market/useMarketQueries';

const timeFrameOptions = ['1m', '5m', '15m', '1h', '4h'];

export function PredictionPage() {
  const [draftSymbol, setDraftSymbol] = useState('BTCUSDT');
  const [draftTimeFrame, setDraftTimeFrame] = useState('1h');
  const [symbol, setSymbol] = useState('BTCUSDT');
  const [timeFrame, setTimeFrame] = useState('1h');
  const predictionQuery = usePrediction(symbol, timeFrame);

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Support & Resistance"
        badge="XGBoost endpoint"
        title="Review support and resistance levels from the ML model"
        description="This screen translates the prediction payload into decision-ready metrics: current price, support, resistance, upside, downside, and risk-reward."
      />

      <EndpointCard
        title="Prediction request"
        endpoint="/xgboostPrediction/"
        description="Train and request the latest support and resistance forecast for a symbol and timeframe."
      >
        <form
          className="grid gap-4 md:grid-cols-[1fr,180px,auto]"
          onSubmit={(event) => {
            event.preventDefault();
            setSymbol(draftSymbol.trim().toUpperCase());
            setTimeFrame(draftTimeFrame);
          }}
        >
          <Field label="Symbol">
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
            <Button type="submit">Run forecast</Button>
          </div>
        </form>
      </EndpointCard>

      {predictionQuery.isLoading ? <LoadingPanel title="Running support and resistance forecast..." /> : null}
      {predictionQuery.isError ? (
        <ErrorPanel
          title="Prediction could not be loaded"
          body={getErrorMessage(predictionQuery.error, 'Check the backend service and model dependencies.')}
        />
      ) : null}

      {!predictionQuery.isLoading && !predictionQuery.isError && predictionQuery.data ? (
        <>
          <div className="grid gap-4 xl:grid-cols-5">
            <StatCard
              label="Current Price"
              value={formatCurrency(predictionQuery.data.current_price)}
              helper="Latest spot used by the model."
              tone="accent"
            />
            <StatCard
              label="Resistance"
              value={formatCurrency(predictionQuery.data.resistance)}
              helper="Upper zone estimated by XGBoost."
              tone="success"
            />
            <StatCard
              label="Support"
              value={formatCurrency(predictionQuery.data.support)}
              helper="Lower zone estimated by XGBoost."
              tone="warning"
            />
            <StatCard
              label="Upside"
              value={formatPercent(predictionQuery.data.upside_pct)}
              helper="Percent move from current price to resistance."
              tone="success"
            />
            <StatCard
              label="Risk / Reward"
              value={formatNumber(predictionQuery.data.risk_reward_ratio, 2)}
              helper="Relative upside vs downside from the returned zones."
              tone="accent"
            />
          </div>

          <EndpointCard
            title="Prediction details"
            endpoint="XGBoost payload"
            description="Use this panel as the base for a future probability chart, zone overlays, or backtesting widgets."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-50/80 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-muted">Model timing</p>
                <p className="mt-3 font-display text-3xl font-semibold">
                  {formatNumber(predictionQuery.data.prediction_time_ms, 0)} ms
                </p>
                <p className="mt-2 text-sm text-muted">{formatDateTime(predictionQuery.data.timestamp)}</p>
              </div>
              <div className="rounded-3xl bg-slate-50/80 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-muted">Downside</p>
                <p className="mt-3 font-display text-3xl font-semibold text-danger">
                  {formatPercent(predictionQuery.data.downside_pct)}
                </p>
                <p className="mt-2 text-sm text-muted">Distance between current price and support.</p>
              </div>
            </div>
          </EndpointCard>
        </>
      ) : null}
    </div>
  );
}
