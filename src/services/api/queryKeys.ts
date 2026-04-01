export const queryKeys = {
  trend: (symbol: string, timeFrame: string) => ['trend', symbol, timeFrame] as const,
  bestEvents: ['best-events'] as const,
  marketEvents: (page: number, limit: number) => ['market-events', page, limit] as const,
  atr: (symbol: string) => ['atr', symbol] as const,
  prediction: (symbol: string, timeFrame: string) =>
    ['prediction', symbol, timeFrame] as const,
  sentiment: ['sentiment'] as const,
};
