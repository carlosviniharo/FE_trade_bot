# Trade Bot UI

Standalone React + Tailwind dashboard for the `trade_bot` backend.

## Purpose

This frontend is focused on:

- visualizing `/marketTrendLabel/` as a trading chart for entry context
- exposing the existing backend endpoints through reusable dashboard modules
- staying scalable so future endpoints can be added without redesigning the app

The frontend lives in its own project folder: `trade-bot-ui/`.

## Stack

- React + TypeScript
- Vite
- Tailwind CSS
- TanStack Query
- Axios
- Recharts

## Run

1. Open a terminal in `trade-bot-ui/`
2. Install dependencies
3. Copy `.env.example` to `.env`
4. Set `VITE_API_BASE_URL` to your backend URL if needed
5. Start the dev server

```bash
npm install
npm run dev
```

## Backend expectation

The app expects the FastAPI service to be reachable at `http://localhost:8000` by default.

If the browser cannot call the API, add CORS support on the backend. For FastAPI that usually means enabling `CORSMiddleware` for the frontend origin, for example `http://localhost:5173`.

## Implemented screens

- Overview dashboard
- Trend Levels
- Market Events
- ATR Signals
- Support / Resistance
- Sentiment
- Messaging

## Suggested next additions

- symbol watchlists with saved filters
- alert timeline combining trend flips and event spikes
- execution checklist before sending alerts
- model health and latency monitoring
- click-through drilldown from market events into trend charts

## Structure

```text
trade-bot-ui/
  src/
    app/              # app bootstrap and router
    components/       # shared layout, cards, forms, charts
    data/             # navigation and dashboard templates
    features/         # query hooks and endpoint-focused logic
    pages/            # route-level screens
    services/api/     # axios client and endpoint calls
    types/            # shared API response types
```
