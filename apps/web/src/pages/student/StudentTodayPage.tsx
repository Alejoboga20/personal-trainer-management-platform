import { ChevronRightIcon, ClockIcon, PlayIcon } from 'lucide-react';
import { List, ListRow } from '@/components/list';
import { Page, PageHeader } from '@/components/page';
import { Section } from '@/components/section';
import { StatCard } from '@/components/stat-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Demo content: illustrates the Student App layout until real data exists.

const exercises = [
  { name: 'Barbell bench press', prescription: '4 × 6', load: '72.5 kg' },
  { name: 'Weighted pull-up', prescription: '4 × 5', load: '+10 kg' },
  { name: 'Seated dumbbell press', prescription: '3 × 10', load: '22 kg' },
  { name: 'Chest-supported row', prescription: '3 × 12', load: '30 kg' },
  { name: 'Cable face pull', prescription: '3 × 15', load: '15 kg' },
];

const history = [
  { name: 'Lower Body B', date: 'Sat, 6 Dec', duration: '48 min' },
  { name: 'Upper Body Hypertrophy', date: 'Thu, 4 Dec', duration: '55 min' },
  { name: 'Lower Body A', date: 'Tue, 2 Dec', duration: '51 min' },
];

export function StudentTodayPage() {
  return (
    <Page className="gap-8">
      <PageHeader eyebrow="Week 3 · Day 2" title="Hi Sofia, ready to train?" />

      <Card className="gap-6">
        <CardHeader>
          <CardTitle className="text-lg">Upper Body Strength</CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <ClockIcon className="size-3.5" aria-hidden />
            About 55 min · 5 exercises
          </CardDescription>
          <CardAction>
            <Badge variant="brand">Today</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ol className="flex flex-col">
            {exercises.map((exercise, index) => (
              <li
                key={exercise.name}
                className="flex items-center gap-3 border-b py-3.5 last:border-b-0 last:pb-0"
              >
                <span className="w-4 shrink-0 text-sm text-muted-foreground tabular-nums">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1 text-sm leading-snug font-medium">
                  {exercise.name}
                </span>
                <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  {exercise.prescription}
                </span>
                <span className="w-16 shrink-0 text-right text-sm font-medium tabular-nums">
                  {exercise.load}
                </span>
              </li>
            ))}
          </ol>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3">
          <Button variant="brand" size="lg">
            <PlayIcon className="fill-current" />
            Start session
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Coach note: keep 2 reps in reserve on the bench today.
          </p>
        </CardFooter>
      </Card>

      <Section title="Your progress">
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="This week" value="2" unit="/ 4 sessions" />
          <StatCard
            label="Bench e1RM"
            value="84"
            unit="kg"
            trend={{ value: '+2.5 kg', direction: 'up', good: true }}
          />
        </div>
      </Section>

      <Section title="Recent sessions">
        <List>
          {history.map((session) => (
            <ListRow
              key={session.date}
              to="/student/history"
              title={session.name}
              description={`${session.date} · ${session.duration}`}
              trailing={<ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden />}
            />
          ))}
        </List>
      </Section>
    </Page>
  );
}
