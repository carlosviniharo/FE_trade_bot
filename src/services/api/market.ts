import { apiClient } from '@/services/api/client';
import type {
  AtrResultsResponse,
  MarketEvent,
  MarketSentiment,
  MarketTrendLabel,
  PaginatedResponse,
  SendMessagePayload,
  XGBoostPredictionResult,
} from '@/types/market';

export async function fetchTrendLabels(symbol: string, timeFrame: string) {
  const response = await apiClient.get<MarketTrendLabel[]>('/marketTrendLabel/', {
    params: { symbol, time_frame: timeFrame },
  });
  return response.data;
}

export async function fetchBestMarketEvents() {
  const response = await apiClient.get<MarketEvent[]>('/bestMarketEvents/');
  return response.data;
}

export async function fetchMarketEvents(page = 1, limit = 10) {
  const response = await apiClient.get<PaginatedResponse<MarketEvent>>('/marketEvents/', {
    params: { page, limit },
  });
  return response.data;
}

export async function fetchAtr(symbol: string) {
  const response = await apiClient.get<AtrResultsResponse>('/getAtrBySymbol/', {
    params: { symbol },
  });
  return response.data;
}

export async function fetchPrediction(symbol: string, timeFrame: string) {
  const response = await apiClient.get<XGBoostPredictionResult>('/xgboostPrediction/', {
    params: { symbol, time_frame: timeFrame },
  });
  return response.data;
}

export async function fetchSentiment() {
  const response = await apiClient.get<MarketSentiment>('/marketSentiment/');
  return response.data;
}

export async function sendWhatsappMessage(payload: SendMessagePayload) {
  const response = await apiClient.post<SendMessagePayload>('/sendMessageWP/', payload);
  return response.data;
}

export async function sendTelegramMessage(payload: SendMessagePayload) {
  const response = await apiClient.post<SendMessagePayload>('/sendMessageTG/', payload);
  return response.data;
}
