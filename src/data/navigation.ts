import {
  Activity,
  BellRing,
  ChartCandlestick,
  Gauge,
  LayoutDashboard,
  MessageSquare,
  Radar,
} from 'lucide-react';

export const navigationItems = [
  {
    title: 'Overview',
    description: 'Signal dashboard',
    to: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Trend Levels',
    description: 'Entry graph',
    to: '/trend-levels',
    icon: ChartCandlestick,
  },
  {
    title: 'Market Events',
    description: 'Volume spikes',
    to: '/market-events',
    icon: Activity,
  },
  {
    title: 'ATR Signals',
    description: 'Volatility',
    to: '/atr-signals',
    icon: Gauge,
  },
  {
    title: 'S/R Forecast',
    description: 'XGBoost zones',
    to: '/support-resistance',
    icon: Radar,
  },
  {
    title: 'Sentiment',
    description: 'Market pulse',
    to: '/sentiment',
    icon: BellRing,
  },
  {
    title: 'Messaging',
    description: 'Delivery templates',
    to: '/messaging',
    icon: MessageSquare,
  },
];
