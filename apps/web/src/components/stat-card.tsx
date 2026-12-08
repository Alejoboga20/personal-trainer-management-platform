import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  /** Unit shown after the value, in a quieter style (kg, %, min). */
  unit?: ReactNode;
  /** Change versus the previous period. `good` decides the color, not the direction. */
  trend?: { value: ReactNode; direction: 'up' | 'down'; good: boolean };
  hint?: ReactNode;
  /** Use the brand color to draw attention (e.g. items waiting for the coach). */
  highlight?: boolean;
  className?: string;
}

export function StatCard({
  label,
  value,
  unit,
  trend,
  hint,
  highlight = false,
  className,
}: StatCardProps) {
  const TrendIcon = trend?.direction === 'down' ? ArrowDownRightIcon : ArrowUpRightIcon;

  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-xl border bg-card p-5 shadow-panel',
        highlight && 'border-brand/30',
        className,
      )}
    >
      <p className="eyebrow flex items-center gap-2">
        {highlight && <span aria-hidden className="size-1.5 rounded-full bg-brand" />}
        {label}
      </p>
      <p className="flex items-baseline gap-1">
        <span className="text-3xl font-semibold tracking-tight tabular-nums">{value}</span>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </p>
      {(trend ?? hint) && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          {trend && (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 font-medium tabular-nums',
                trend.good ? 'text-success' : 'text-destructive',
              )}
            >
              <TrendIcon className="size-3.5" aria-hidden />
              {trend.value}
            </span>
          )}
          {hint}
        </p>
      )}
    </div>
  );
}
