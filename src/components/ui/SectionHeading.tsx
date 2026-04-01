import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description: string;
  badge?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  badge,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex flex-wrap items-center gap-3">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">{eyebrow}</p> : null}
        {badge ? <Badge tone="accent">{badge}</Badge> : null}
      </div>
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-copy md:text-4xl">{title}</h1>
        <p className="max-w-3xl text-sm leading-6 text-muted md:text-base">{description}</p>
      </div>
    </div>
  );
}
