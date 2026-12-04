import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useReadiness } from '../use-readiness';

type Tone = 'pending' | 'success' | 'warning' | 'error';

const toneClasses: Record<Tone, string> = {
  pending: 'bg-muted-foreground',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-destructive',
};

function StatusRow({ label, value, tone }: { label: string; value: string; tone: Tone }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="flex items-center gap-2 text-sm font-medium">
        <span aria-hidden className={cn('size-2 rounded-full', toneClasses[tone])} />
        {value}
      </dd>
    </div>
  );
}

export function BackendStatus() {
  const { data, isPending, isError } = useReadiness();

  let api: { value: string; tone: Tone } = { value: 'Checking…', tone: 'pending' };
  let database: { value: string; tone: Tone } = { value: 'Checking…', tone: 'pending' };

  if (isError) {
    api = { value: 'Unreachable', tone: 'error' };
    database = { value: 'Unknown', tone: 'pending' };
  } else if (!isPending) {
    api = { value: 'Connected', tone: 'success' };
    database =
      data.checks.database === 'up'
        ? { value: 'Connected', tone: 'success' }
        : { value: 'Unavailable', tone: 'warning' };
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>System status</CardTitle>
        <CardDescription>
          Live connectivity check against the API readiness endpoint.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="divide-y">
          <StatusRow label="API" {...api} />
          <StatusRow label="Database" {...database} />
        </dl>
      </CardContent>
    </Card>
  );
}
