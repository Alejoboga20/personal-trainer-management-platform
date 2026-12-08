import { CalendarClockIcon, PlusIcon, UserPlusIcon } from 'lucide-react';
import { Link } from 'react-router';
import { EmptyState } from '@/components/empty-state';
import { List, ListRow } from '@/components/list';
import { Page, PageHeader } from '@/components/page';
import { Section } from '@/components/section';
import { StatCard } from '@/components/stat-card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Demo content: illustrates the Coach Portal layout until real data exists.

const attention = [
  {
    name: 'Daniel Ortiz',
    reason: 'Missed 3 scheduled sessions',
    badge: { label: 'Inactive 9 days', variant: 'brand' as const },
  },
  {
    name: 'Priya Shah',
    reason: 'Reported knee discomfort on split squats',
    badge: { label: 'Feedback', variant: 'neutral' as const },
  },
  {
    name: 'Marcus Lee',
    reason: 'Program ends this week',
    badge: { label: 'Renew program', variant: 'neutral' as const },
  },
  {
    name: 'Emma Novak',
    reason: 'Bench press stalled for 3 weeks',
    badge: { label: 'Plateau', variant: 'neutral' as const },
  },
];

const activity = [
  { name: 'Sofia Reyes', action: 'Completed Upper Body Strength', meta: '52 min · 2h ago' },
  { name: 'Liam Carter', action: 'Logged a new deadlift PR — 160 kg', meta: '4h ago' },
  { name: 'Priya Shah', action: 'Left feedback on Lower Body B', meta: 'Yesterday' },
  { name: 'Noah Kim', action: 'Completed onboarding questionnaire', meta: 'Yesterday' },
];

export function CoachDashboardPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Monday, 8 December"
        title="Good morning, Alex"
        description="Five check-ins are waiting for your review and two students need attention this week."
        actions={
          <>
            <Button variant="secondary">
              <UserPlusIcon />
              Invite student
            </Button>
            <Button>
              <PlusIcon />
              New program
            </Button>
          </>
        }
      />

      <section aria-label="Key metrics" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard
          label="Active students"
          value="24"
          trend={{ value: '+3', direction: 'up', good: true }}
          hint="this month"
        />
        <StatCard
          label="Sessions this week"
          value="86"
          trend={{ value: '+12%', direction: 'up', good: true }}
          hint="vs last week"
        />
        <StatCard
          label="Adherence"
          value="82"
          unit="%"
          trend={{ value: '−4%', direction: 'down', good: false }}
          hint="last 30 days"
        />
        <StatCard label="Check-ins to review" value="5" hint="Oldest from Friday" highlight />
      </section>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
        <Section
          title="Needs attention"
          description="Students whose training signals changed recently."
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/coach/students">View all</Link>
            </Button>
          }
        >
          <List>
            {attention.map((student) => (
              <ListRow
                key={student.name}
                to="/coach/students"
                leading={<Avatar name={student.name} />}
                title={student.name}
                description={student.reason}
                trailing={<Badge variant={student.badge.variant}>{student.badge.label}</Badge>}
              />
            ))}
          </List>
        </Section>

        <Section title="Recent activity" description="Sessions and feedback from your students.">
          <List>
            {activity.map((item) => (
              <ListRow
                key={item.action}
                leading={<Avatar name={item.name} size="sm" />}
                title={item.name}
                description={item.action}
                trailing={<span className="text-xs text-muted-foreground">{item.meta}</span>}
              />
            ))}
          </List>
        </Section>
      </div>

      <Section title="Upcoming check-ins">
        <EmptyState
          icon={CalendarClockIcon}
          title="No check-ins scheduled"
          description="Weekly check-ins you schedule with students will appear here, with their latest training summary."
          action={<Button variant="secondary">Schedule check-in</Button>}
        />
      </Section>
    </Page>
  );
}
