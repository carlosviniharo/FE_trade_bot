import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const toneClasses = {
  neutral: 'bg-slate-100 text-slate-700',
  accent: 'bg-accentSoft text-accent',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
};

interface BadgeProps {
  children: ReactNode;
  tone?: keyof typeof toneClasses;
  className?: string;
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
