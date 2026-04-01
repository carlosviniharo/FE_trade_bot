import { Badge } from '@/components/ui/Badge';
import { Panel } from '@/components/ui/Panel';

interface StatCardProps {
  label: string;
  value: string;
  helper: string;
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
}

export function StatCard({ label, value, helper, tone = 'neutral' }: StatCardProps) {
  return (
    <Panel className="space-y-4">
      <Badge tone={tone}>{label}</Badge>
      <div className="space-y-2">
        <p className="font-display text-3xl font-bold tracking-tight text-copy">{value}</p>
        <p className="text-sm leading-6 text-muted">{helper}</p>
      </div>
    </Panel>
  );
}
