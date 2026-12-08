import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/utils';

/** Bordered container for rows of related items (students, sessions, activity). */
export function List({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      className={cn('divide-y overflow-hidden rounded-xl border bg-card shadow-panel', className)}
      {...props}
    />
  );
}

interface ListRowProps {
  title: ReactNode;
  description?: ReactNode;
  /** Avatar or icon on the left. */
  leading?: ReactNode;
  /** Badge, value or timestamp on the right. */
  trailing?: ReactNode;
  /** Makes the whole row a link. */
  to?: string;
  className?: string;
}

export function ListRow({ title, description, leading, trailing, to, className }: ListRowProps) {
  const content = (
    <>
      {leading}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-sm font-medium">{title}</span>
        {description && (
          <span className="truncate text-sm text-muted-foreground">{description}</span>
        )}
      </div>
      {trailing && <div className="flex shrink-0 items-center gap-2">{trailing}</div>}
    </>
  );
  const rowClasses = 'flex min-h-16 items-center gap-3.5 px-5 py-3';

  return (
    <li className={className}>
      {to ? (
        <Link
          to={to}
          className={cn(
            rowClasses,
            'transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-offset-[-2px]',
          )}
        >
          {content}
        </Link>
      ) : (
        <div className={rowClasses}>{content}</div>
      )}
    </li>
  );
}
