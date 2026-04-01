import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { AtrSignalsPage } from '@/pages/AtrSignalsPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { MarketEventsPage } from '@/pages/MarketEventsPage';
import { MessagingPage } from '@/pages/MessagingPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PredictionPage } from '@/pages/PredictionPage';
import { SentimentPage } from '@/pages/SentimentPage';
import { TrendLevelsPage } from '@/pages/TrendLevelsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'trend-levels', element: <TrendLevelsPage /> },
      { path: 'market-events', element: <MarketEventsPage /> },
      { path: 'atr-signals', element: <AtrSignalsPage /> },
      { path: 'support-resistance', element: <PredictionPage /> },
      { path: 'sentiment', element: <SentimentPage /> },
      { path: 'messaging', element: <MessagingPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
    errorElement: <NotFoundPage />,
  },
]);
