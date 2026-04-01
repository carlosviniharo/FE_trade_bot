import {
  Area,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Panel } from '@/components/ui/Panel';
import { formatCompactDate, formatCurrency } from '@/lib/formatters';
import { normalizeTrend, trendMeta } from '@/lib/trend';
import type { MarketTrendLabel } from '@/types/market';

interface TrendChartProps {
  data: MarketTrendLabel[];
}

function transformTrendData(data: MarketTrendLabel[]) {
  return data.map((item, index) => {
    const currentTrend = normalizeTrend(item.trend);
    const previousTrend = index > 0 ? normalizeTrend(data[index - 1].trend) : currentTrend;
    const isLongEntry = currentTrend === 1 && previousTrend !== 1;
    const isShortEntry = currentTrend === -1 && previousTrend !== -1;

    return {
      ...item,
      trend: currentTrend,
      trendLabel: trendMeta[currentTrend].label,
      longEntryPrice: isLongEntry ? item.close : null,
      shortEntryPrice: isShortEntry ? item.close : null,
      xLabel: formatCompactDate(item.timestamp),
    };
  });
}

function getTrendGradientStops(data: ReturnType<typeof transformTrendData>) {
  if (data.length === 0) {
    return [
      { offset: '0%', color: '#006eff' },
      { offset: '100%', color: '#006eff' },
    ];
  }

  if (data.length === 1) {
    const color = trendMeta[data[0].trend].chartColor;

    return [
      { offset: '0%', color },
      { offset: '100%', color },
    ];
  }

  return data.map((item, index) => ({
    offset: `${(index / (data.length - 1)) * 100}%`,
    color: trendMeta[item.trend].chartColor,
  }));
}

export function TrendChart({ data }: TrendChartProps) {
  const chartData = transformTrendData(data);
  const trendGradientStops = getTrendGradientStops(chartData);

  return (
    <Panel className="panel-grid h-[520px] p-4 md:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Trend Graph</p>
          <h3 className="font-display text-2xl font-semibold">Price with trend regime and entry flips</h3>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: trendMeta[1].chartColor }} />
            Long entry
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: trendMeta[-1].chartColor }} />
            Short entry
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: trendMeta[0].chartColor }} />
            Both sides
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="90%">
        <ComposedChart data={chartData} margin={{ top: 12, right: 20, bottom: 16, left: 0 }}>
          <defs>
            <linearGradient id="trendStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              {trendGradientStops.map((stop) => (
                <stop key={`stroke-${stop.offset}`} offset={stop.offset} stopColor={stop.color} />
              ))}
            </linearGradient>
            <linearGradient id="trendArea" x1="0%" y1="0%" x2="100%" y2="0%">
              {trendGradientStops.map((stop) => (
                <stop key={`fill-${stop.offset}`} offset={stop.offset} stopColor={stop.color} stopOpacity={0.22} />
              ))}
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#d7dbcf" vertical={false} />
          <XAxis
            dataKey="xLabel"
            tickLine={false}
            axisLine={false}
            minTickGap={28}
            tick={{ fill: '#616b7b', fontSize: 12 }}
          />
          <YAxis
            yAxisId="price"
            tickLine={false}
            axisLine={false}
            width={84}
            tickFormatter={(value) => formatCurrency(Number(value), 0)}
            tick={{ fill: '#616b7b', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 24,
              borderColor: '#d7dbcf',
              boxShadow: '0 14px 45px rgba(12,16,33,0.12)',
              backgroundColor: 'rgba(255,255,250,0.98)',
            }}
            formatter={(value, name) => {
              if (name === 'close') return [formatCurrency(Number(value)), 'Price'];
              return [value, name];
            }}
            labelFormatter={(_, payload) => {
              const item = payload?.[0]?.payload;
              return item ? `${item.xLabel} • ${item.trendLabel}` : '';
            }}
          />
          <Area
            yAxisId="price"
            type="monotone"
            dataKey="close"
            stroke="url(#trendStroke)"
            strokeWidth={3}
            fill="url(#trendArea)"
          />
          <Scatter yAxisId="price" dataKey="longEntryPrice" fill="#179265" />
          <Scatter yAxisId="price" dataKey="shortEntryPrice" fill="#d04539" />
        </ComposedChart>
      </ResponsiveContainer>
    </Panel>
  );
}
