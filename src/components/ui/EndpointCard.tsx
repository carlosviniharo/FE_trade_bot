import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Panel } from '@/components/ui/Panel';

interface EndpointCardProps {
  title: string;
  endpoint: string;
  description: string;
  method?: 'GET' | 'POST';
  children?: ReactNode;
}

export function EndpointCard({
  title,
  endpoint,
  description,
  method = 'GET',
  children,
}: EndpointCardProps) {
  return (
    <Panel className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            {/* <Badge tone={method === 'GET' ? 'accent' : 'warning'}>{method}</Badge> */}
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {endpoint}
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold">{title}</h3>
          <p className="max-w-2xl text-sm leading-6 text-muted">{description}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 text-muted" />
      </div>
      {children}
    </Panel>
  );
}
