import { ArrowRightIcon, InboxIcon, PlusIcon, SearchIcon, Trash2Icon } from 'lucide-react';
import type { ReactNode } from 'react';
import { EmptyState } from '@/components/empty-state';
import { List, ListRow } from '@/components/list';
import { Page, PageHeader } from '@/components/page';
import { Section } from '@/components/section';
import { StatCard } from '@/components/stat-card';
import { Avatar } from '@/components/ui/avatar';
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
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

// Internal style playground (development builds only). Shows every token and primitive
// in both themes. Keep it in sync when adding tokens or components.

const surfaceTokens = [
  { name: 'background', className: 'bg-background', use: 'App canvas' },
  { name: 'card', className: 'bg-card', use: 'Panels, cards, lists' },
  { name: 'popover', className: 'bg-popover', use: 'Menus, dialogs' },
  { name: 'muted', className: 'bg-muted', use: 'Quiet fills, active tab' },
  { name: 'field', className: 'bg-field', use: 'Form controls' },
];

const contentTokens = [
  { name: 'foreground', className: 'bg-foreground', use: 'Primary text' },
  { name: 'muted-foreground', className: 'bg-muted-foreground', use: 'Secondary text' },
  { name: 'primary', className: 'bg-primary', use: 'Main action' },
  { name: 'border', className: 'bg-border', use: 'Dividers, outlines' },
  { name: 'border-strong', className: 'bg-border-strong', use: 'Hover, emphasis' },
];

const accentTokens = [
  { name: 'brand', className: 'bg-brand', use: 'Highlight, selection, one key CTA' },
  { name: 'brand-muted', className: 'bg-brand-muted', use: 'Highlight backgrounds' },
  { name: 'success', className: 'bg-success', use: 'Positive status, good trends' },
  { name: 'destructive', className: 'bg-destructive', use: 'Errors, destructive actions' },
];

const typeScale = [
  { label: 'Display · text-5xl semibold', className: 'text-5xl font-semibold tracking-tight' },
  { label: 'Page title · text-3xl semibold', className: 'text-3xl font-semibold tracking-tight' },
  { label: 'Section title · text-base semibold', className: 'text-base font-semibold' },
  { label: 'Body · text-sm', className: 'text-sm' },
  { label: 'Secondary · text-sm muted', className: 'text-sm text-muted-foreground' },
  { label: 'Eyebrow · .eyebrow', className: 'eyebrow' },
];

const spacingScale = [
  { token: '1.5', px: 6 },
  { token: '3', px: 12 },
  { token: '4', px: 16 },
  { token: '6', px: 24 },
  { token: '8', px: 32 },
  { token: '10', px: 40 },
];

const radii = [
  { name: 'rounded-md', className: 'rounded-md', use: 'Small items' },
  { name: 'rounded-lg', className: 'rounded-lg', use: 'Fields, nav items' },
  { name: 'rounded-xl', className: 'rounded-xl', use: 'Cards, lists' },
  { name: 'rounded-2xl', className: 'rounded-2xl', use: 'Dialogs' },
  { name: 'rounded-full', className: 'rounded-full', use: 'Buttons, tabs, badges' },
];

function Swatches({ tokens }: { tokens: { name: string; className: string; use: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {tokens.map((token) => (
        <div key={token.name} className="flex flex-col gap-2">
          <div className={`h-16 rounded-lg border border-border-strong ${token.className}`} />
          <div>
            <p className="font-mono text-xs">{token.name}</p>
            <p className="text-xs text-muted-foreground">{token.use}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="eyebrow">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function UiShowcasePage() {
  return (
    <Page className="gap-16">
      <PageHeader
        eyebrow="Internal · development only"
        title="UI foundation"
        description="Tokens, primitives and patterns of the Coachboard interface. Use the theme toggle in the header to check both themes."
      />

      <Section
        title="Color"
        description="Surfaces stack from back to front. Brand is the only color accent."
      >
        <div className="flex flex-col gap-8">
          <Specimen label="Surfaces">
            <div className="w-full">
              <Swatches tokens={surfaceTokens} />
            </div>
          </Specimen>
          <Specimen label="Content and lines">
            <div className="w-full">
              <Swatches tokens={contentTokens} />
            </div>
          </Specimen>
          <Specimen label="Accent and status">
            <div className="w-full">
              <Swatches tokens={accentTokens} />
            </div>
          </Specimen>
        </div>
      </Section>

      <Section title="Typography" description="Geist. Hierarchy from size and weight, not color.">
        <Card>
          <CardContent className="flex flex-col divide-y">
            {typeScale.map((type) => (
              <div
                key={type.label}
                className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-64 shrink-0 font-mono text-xs text-muted-foreground">
                  {type.label}
                </span>
                <span className={type.className}>Progress you can see</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section
        title="Spacing and radius"
        description="Tailwind's 4px scale. Rounder means more interactive."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardContent className="flex flex-col gap-3">
              {spacingScale.map((space) => (
                <div key={space.token} className="flex items-center gap-4">
                  <span className="w-20 font-mono text-xs text-muted-foreground">
                    {space.token} · {space.px}px
                  </span>
                  <span
                    className="h-3 rounded-sm bg-foreground/80"
                    style={{ width: space.px * 2 }}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="grid grid-cols-3 gap-4 sm:grid-cols-5">
              {radii.map((radius) => (
                <div key={radius.name} className="flex flex-col items-center gap-2 text-center">
                  <div
                    className={`size-14 border border-border-strong bg-muted ${radius.className}`}
                  />
                  <span className="font-mono text-[0.625rem] text-muted-foreground">
                    {radius.name}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section
        title="Buttons"
        description="Pill-shaped. One primary action per view; brand at most once per screen."
      >
        <Card>
          <CardContent className="flex flex-col gap-8">
            <Specimen label="Variants">
              <Button>Primary</Button>
              <Button variant="brand">Brand</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">
                <Trash2Icon />
                Delete
              </Button>
              <Button variant="link">Link</Button>
            </Specimen>
            <Specimen label="Sizes">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" variant="secondary" aria-label="Add">
                <PlusIcon />
              </Button>
              <Button size="icon-sm" variant="ghost" aria-label="Search">
                <SearchIcon />
              </Button>
            </Specimen>
            <Specimen label="States">
              <Button disabled>Disabled</Button>
              <Button variant="secondary" disabled>
                Disabled
              </Button>
              <Button>
                Continue
                <ArrowRightIcon />
              </Button>
            </Specimen>
          </CardContent>
        </Card>
      </Section>

      <Section
        title="Form fields"
        description="Inset fields. Labels above, help or error text below."
      >
        <Card>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="showcase-name">Student name</Label>
              <Input id="showcase-name" placeholder="e.g. Sofia Reyes" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="showcase-goal">Primary goal</Label>
              <Select>
                <SelectTrigger id="showcase-goal">
                  <SelectValue placeholder="Select a goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="strength">Strength</SelectItem>
                  <SelectItem value="hypertrophy">Hypertrophy</SelectItem>
                  <SelectItem value="fat-loss">Fat loss</SelectItem>
                  <SelectItem value="performance">Sport performance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="showcase-weight">Body weight (kg)</Label>
              <Input
                id="showcase-weight"
                inputMode="decimal"
                defaultValue="7O"
                aria-invalid
                aria-describedby="showcase-weight-error"
              />
              <p id="showcase-weight-error" className="text-xs text-destructive">
                Enter a number, e.g. 70.5
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="showcase-disabled">Coach (read only)</Label>
              <Input id="showcase-disabled" defaultValue="Alex Morgan" disabled />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <Label htmlFor="showcase-notes">Injuries or limitations</Label>
              <Textarea
                id="showcase-notes"
                placeholder="Anything your coach should know before programming your training"
              />
              <p className="text-xs text-muted-foreground">Only your coach can see this.</p>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="Cards and badges">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Hypertrophy block · 8 weeks</CardTitle>
              <CardDescription>4 sessions per week · Assigned to 6 students</CardDescription>
              <CardAction>
                <Badge variant="success" dot>
                  Active
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Upper/lower split with progressive overload on the main lifts and a deload in week 5.
            </CardContent>
            <CardFooter>
              <Button size="sm" variant="secondary">
                Open program
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
              <CardDescription>
                Short status labels. Color only when it carries meaning.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge>Neutral</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="brand">Needs review</Badge>
              <Badge variant="success" dot>
                On track
              </Badge>
              <Badge variant="destructive" dot>
                Overdue
              </Badge>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title="Tabs and dialog">
        <Card>
          <CardContent className="flex flex-col gap-8">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="program">Program</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="text-sm text-muted-foreground">
                Overview: adherence, last sessions and open feedback.
              </TabsContent>
              <TabsContent value="program" className="text-sm text-muted-foreground">
                Program: the current training block and its weeks.
              </TabsContent>
              <TabsContent value="notes" className="text-sm text-muted-foreground">
                Notes: private coach notes about this student.
              </TabsContent>
            </Tabs>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" className="w-fit">
                  Open dialog
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite a student</DialogTitle>
                  <DialogDescription>
                    They will receive a link to complete their onboarding questionnaire.
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="showcase-invite-email">Email</Label>
                  <Input
                    id="showcase-invite-email"
                    type="email"
                    placeholder="student@example.com"
                  />
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button>Send invite</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </Section>

      <Section title="Patterns" description="Composites used by both shells.">
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Active students"
              value="24"
              trend={{ value: '+3', direction: 'up', good: true }}
              hint="this month"
            />
            <StatCard
              label="Adherence"
              value="82"
              unit="%"
              trend={{ value: '−4%', direction: 'down', good: false }}
            />
            <StatCard label="Squat e1RM" value="142.5" unit="kg" />
            <StatCard label="To review" value="5" highlight hint="check-ins" />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <List>
              <ListRow
                to="/dev/ui"
                leading={<Avatar name="Daniel Ortiz" />}
                title="Daniel Ortiz"
                description="Missed 3 scheduled sessions"
                trailing={<Badge variant="brand">Inactive</Badge>}
              />
              <ListRow
                leading={<Avatar name="Priya Shah" />}
                title="Priya Shah"
                description="Static row, no link"
                trailing={<span className="text-xs text-muted-foreground">2h ago</span>}
              />
            </List>
            <EmptyState
              icon={InboxIcon}
              title="No messages yet"
              description="Questions from your students will show up here."
            />
          </div>
        </div>
      </Section>
    </Page>
  );
}
