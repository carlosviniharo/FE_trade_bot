import { useMutation, useQuery } from '@tanstack/react-query';
import {
  fetchAtr,
  fetchBestMarketEvents,
  fetchMarketEvents,
  fetchPrediction,
  fetchSentiment,
  sendTelegramMessage,
  sendWhatsappMessage,
} from '@/services/api/market';
import { queryKeys } from '@/services/api/queryKeys';

export function useBestMarketEvents() {
  return useQuery({
    queryKey: queryKeys.bestEvents,
    queryFn: fetchBestMarketEvents,
  });
}

export function useMarketEvents(page: number, limit: number) {
  return useQuery({
    queryKey: queryKeys.marketEvents(page, limit),
    queryFn: () => fetchMarketEvents(page, limit),
  });
}

export function useAtr(symbol: string) {
  return useQuery({
    queryKey: queryKeys.atr(symbol),
    queryFn: () => fetchAtr(symbol),
    enabled: Boolean(symbol),
  });
}

export function usePrediction(symbol: string, timeFrame: string) {
  return useQuery({
    queryKey: queryKeys.prediction(symbol, timeFrame),
    queryFn: () => fetchPrediction(symbol, timeFrame),
    enabled: Boolean(symbol && timeFrame),
  });
}

export function useSentiment() {
  return useQuery({
    queryKey: queryKeys.sentiment,
    queryFn: fetchSentiment,
  });
}

export function useWhatsappMessage() {
  return useMutation({
    mutationFn: sendWhatsappMessage,
  });
}

export function useTelegramMessage() {
  return useMutation({
    mutationFn: sendTelegramMessage,
  });
}
