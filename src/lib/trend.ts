export type TrendDirection = -1 | 0 | 1;
export type TrendTone = 'success' | 'warning' | 'danger';

export const trendMeta: Record<
  TrendDirection,
  { label: string; tone: TrendTone; chartColor: string; softColor: string }
> = {
  [-1]: {
    label: 'Downtrend',
    tone: 'danger',
    chartColor: '#d04539',
    softColor: '#ffe5e2',
  },
  0: {
    label: 'Both Sides',
    tone: 'warning',
    chartColor: '#c8b21c',
    softColor: '#fdf7d8',
  },
  1: {
    label: 'Uptrend',
    tone: 'success',
    chartColor: '#179265',
    softColor: '#dff7ee',
  },
};

export function normalizeTrend(value: number): TrendDirection {
  if (value > 0) return 1;
  if (value < 0) return -1;
  return 0;
}
