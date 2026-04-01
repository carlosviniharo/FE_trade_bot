import { StatCard } from '@/components/ui/StatCard';
import { formatCurrency } from '@/lib/formatters';
import { normalizeTrend, trendMeta } from '@/lib/trend';
import type { MarketTrendLabel } from '@/types/market';

interface TrendSummaryProps {
  data: MarketTrendLabel[];
}

export function TrendSummary({ data }: TrendSummaryProps) {
  const current = data[data.length - 1];
  const previous = data[data.length - 2];
  const currentTrend = current ? normalizeTrend(current.trend) : 0;
  const previousTrend = previous ? normalizeTrend(previous.trend) : currentTrend;
  const transitions = data.slice(1).filter((item, index) => {
    return normalizeTrend(item.trend) !== normalizeTrend(data[index].trend);
  }).length;
  const latestEntry =
    currentTrend === 1 && previousTrend !== 1
      ? 'Fresh long trigger'
      : currentTrend === -1 && previousTrend !== -1
        ? 'Fresh short trigger'
        : currentTrend === 0
          ? 'Compression / range'
          : 'Trend continuation';

  return (
    <div className="grid gap-4 xl:grid-cols-4">
      <StatCard
        label="Current Bias"
        value={trendMeta[currentTrend].label}
        helper="Last model label returned by `/marketTrendLabel/`."
        tone={trendMeta[currentTrend].tone}
      />
      <StatCard
        label="Latest Price"
        value={current ? formatCurrency(current.close) : '-'}
        helper="Most recent close included in the trend labeling payload."
        tone="accent"
      />
      <StatCard
        label="Transitions"
        value={`${transitions}`}
        helper="Number of label flips in the visible window, useful for measuring noise."
      />
      <StatCard
        label="Entry Context"
        value={latestEntry}
        helper="Detects whether the last point is a new trend entry or continuation."
        tone={trendMeta[currentTrend].tone}
      />
    </div>
  );
}
