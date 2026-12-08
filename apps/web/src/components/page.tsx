import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Top-level wrapper of a page inside a shell: sets the vertical rhythm between blocks. */
export function Page({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-10', className)} {...props} />;
}

interface PageHeaderProps {
  title: ReactNode;
  /** Small uppercase context line above the title (date, program week, area). */
  eyebrow?: ReactNode;
  description?: ReactNode;
  /** Page-level actions, right-aligned on wide screens. */
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ title, eyebrow, description, actions, className }: PageHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h1>
        {description && (
          <p className="max-w-prose text-sm text-pretty text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
