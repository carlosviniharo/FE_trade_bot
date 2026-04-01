import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Field({
  label,
  helper,
  children,
}: {
  label: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <label className="space-y-2">
      <span className="block text-sm font-medium text-copy">{label}</span>
      {children}
      {helper ? <span className="block text-xs text-muted">{helper}</span> : null}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'h-12 w-full rounded-2xl border border-stroke bg-white px-4 text-sm text-copy outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20',
        props.className,
      )}
    />
  );
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        'h-12 w-full rounded-2xl border border-stroke bg-white px-4 text-sm text-copy outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20',
        props.className,
      )}
    />
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        'min-h-32 w-full rounded-2xl border border-stroke bg-white px-4 py-3 text-sm text-copy outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20',
        props.className,
      )}
    />
  );
}
