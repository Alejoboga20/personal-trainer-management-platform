import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Initials avatar. Photos can be added later with an <img> child when profiles exist. */
function Avatar({
  name,
  size = 'default',
  className,
  ...props
}: ComponentProps<'span'> & { name: string; size?: 'sm' | 'default' | 'lg' }) {
  return (
    <span
      data-slot="avatar"
      aria-hidden
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border bg-muted font-medium text-muted-foreground select-none',
        size === 'sm' && 'size-7 text-[0.625rem]',
        size === 'default' && 'size-9 text-xs',
        size === 'lg' && 'size-12 text-sm',
        className,
      )}
      {...props}
    >
      {initials(name)}
    </span>
  );
}

export { Avatar };
