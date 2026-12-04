import { BackendStatus } from '@/features/health/components/BackendStatus';
import { APP_NAME } from '@/lib/constants';

export function HomePage() {
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_minmax(0,22rem)] md:items-start">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{APP_NAME}</h1>
        <p className="max-w-prose text-muted-foreground sm:text-lg">
          One place for independent personal trainers to onboard students, build training programs
          and follow every workout, replacing spreadsheets, forms and chat threads.
        </p>
      </section>
      <BackendStatus />
    </div>
  );
}
