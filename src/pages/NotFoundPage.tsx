import { Link } from 'react-router-dom';
import { Panel } from '@/components/ui/Panel';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Panel className="max-w-xl space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">404</p>
        <h1 className="font-display text-4xl font-bold">Route not found</h1>
        <p className="text-sm leading-6 text-muted">
          The requested screen is not part of the current dashboard configuration.
        </p>
        <Link
          to="/"
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-copy px-5 text-sm font-semibold text-white"
        >
          Return to dashboard
        </Link>
      </Panel>
    </div>
  );
}
