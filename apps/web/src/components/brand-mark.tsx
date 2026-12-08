import { Link } from 'react-router';
import { APP_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';

/** Wordmark used by every shell. */
export function BrandMark({ to = '/', className }: { to?: string; className?: string }) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight',
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground"
      >
        <span className="size-2 rounded-full bg-brand" />
      </span>
      {APP_NAME}
    </Link>
  );
}
