import { useQuery } from '@tanstack/react-query';
import { fetchTrendLabels } from '@/services/api/market';
import { queryKeys } from '@/services/api/queryKeys';

export function useTrendLabels(symbol: string, timeFrame: string) {
  return useQuery({
    queryKey: queryKeys.trend(symbol, timeFrame),
    queryFn: () => fetchTrendLabels(symbol, timeFrame),
    enabled: Boolean(symbol && timeFrame),
  });
}
