import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  title: ReactNode;
  description?: ReactNode;
  /** Small action on the right of the title (a "View all" link, a filter). */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** A titled block of a page. Pages are a stack of sections. */
export function Section({ title, description, action, children, className }: SectionProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 id={headingId} className="text-base font-semibold tracking-tight">
            {title}
          </h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children}
    </section>
  );
}
