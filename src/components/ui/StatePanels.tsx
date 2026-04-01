import { AlertTriangle, LoaderCircle, SearchX } from 'lucide-react';
import { Panel } from '@/components/ui/Panel';

export function LoadingPanel({ title = 'Loading data...' }: { title?: string }) {
  return (
    <Panel className="flex min-h-56 items-center justify-center">
      <div className="flex items-center gap-3 text-muted">
        <LoaderCircle className="h-5 w-5 animate-spin" />
        <span>{title}</span>
      </div>
    </Panel>
  );
}

export function ErrorPanel({ title, body }: { title: string; body: string }) {
  return (
    <Panel className="flex min-h-56 items-center justify-center">
      <div className="max-w-md space-y-3 text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-danger" />
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="text-sm leading-6 text-muted">{body}</p>
      </div>
    </Panel>
  );
}

export function EmptyPanel({ title, body }: { title: string; body: string }) {
  return (
    <Panel className="flex min-h-56 items-center justify-center">
      <div className="max-w-md space-y-3 text-center">
        <SearchX className="mx-auto h-10 w-10 text-muted" />
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="text-sm leading-6 text-muted">{body}</p>
      </div>
    </Panel>
  );
}
