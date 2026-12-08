import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { BackendStatus } from '@/features/health/components/BackendStatus';
import { APP_NAME } from '@/lib/constants';

const experiences = [
  {
    to: '/coach',
    title: 'Coach Portal',
    description: 'Desktop-first workspace to manage students, programs and check-ins.',
  },
  {
    to: '/student',
    title: 'Student App',
    description: 'Mobile-first training companion to follow and log every session.',
  },
];

export function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      <div className="grid gap-10 md:grid-cols-[1fr_minmax(0,22rem)] md:items-start">
        <section className="flex flex-col gap-5">
          <p className="eyebrow">For independent personal trainers</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {APP_NAME}
          </h1>
          <p className="max-w-prose text-pretty text-muted-foreground sm:text-lg">
            One place for independent personal trainers to onboard students, build training programs
            and follow every workout, replacing spreadsheets, forms and chat threads.
          </p>
        </section>
        <BackendStatus />
      </div>

      <section aria-label="Experiences" className="grid gap-4 sm:grid-cols-2">
        {experiences.map((experience) => (
          <Link
            key={experience.to}
            to={experience.to}
            className="group focus-ring flex flex-col gap-2 rounded-xl border bg-card p-6 shadow-panel transition-colors hover:border-border-strong"
          >
            <span className="flex items-center justify-between font-semibold tracking-tight">
              {experience.title}
              <ArrowRightIcon
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden
              />
            </span>
            <span className="text-sm text-muted-foreground">{experience.description}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
