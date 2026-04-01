import type { TrendDirection } from '@/lib/trend';

export interface MarketTrendLabel {
  close: number;
  trend: TrendDirection | number;
  timestamp: string;
}

export interface AtrResult {
  timeframe: string;
  atr: number;
  atr_pct: number;
  atr_above_mean: boolean;
}

export interface AtrResultsResponse {
  timestamp: string;
  atr_results: AtrResult[];
}

export interface MarketEvent {
  id?: string;
  symbol: string;
  event_timestamp: string;
  price_rate?: number;
  atr_pct?: number;
  close: number;
  date_of_creation?: string;
  date_of_modification?: string;
}

export interface PaginatedResponse<T> {
  total: number;
  page: number;
  limit: number;
  items: T[];
}

export interface MarketSentiment {
  report: string;
}

export interface XGBoostPredictionResult {
  time_frame: string;
  current_price: number;
  resistance: number;
  support: number;
  upside_pct: number;
  downside_pct: number;
  risk_reward_ratio: number;
  timestamp: string;
  prediction_time_ms: number;
}

export interface SendMessagePayload {
  message: string;
  success: boolean;
}
