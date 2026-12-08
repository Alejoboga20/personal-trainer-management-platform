import {
  DumbbellIcon,
  LayoutGridIcon,
  type LucideIcon,
  MessageSquareIcon,
  NotebookPenIcon,
  UsersIcon,
} from 'lucide-react';
import { NavLink, Outlet } from 'react-router';
import { BrandMark } from '@/components/brand-mark';
import { ThemeToggle } from '@/components/theme-toggle';
import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: '/coach', label: 'Dashboard', icon: LayoutGridIcon, end: true },
  { to: '/coach/students', label: 'Students', icon: UsersIcon },
  { to: '/coach/programs', label: 'Programs', icon: NotebookPenIcon },
  { to: '/coach/exercises', label: 'Exercises', icon: DumbbellIcon },
  { to: '/coach/messages', label: 'Messages', icon: MessageSquareIcon },
];

const coachName = 'Alex Morgan';

/**
 * Coach Portal shell (desktop-first): fixed sidebar on large screens, a compact top bar
 * with scrollable navigation below `lg`.
 */
export function CoachLayout() {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      {/* Sidebar (lg and up) */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r px-4 py-5 lg:flex">
        <BrandMark to="/coach" className="px-2" />
        <nav aria-label="Coach portal" className="mt-10 flex flex-col gap-1">
          <p className="eyebrow mb-2 px-3">Workspace</p>
          {navItems.map((item) => (
            <SidebarLink key={item.to} item={item} />
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-3 rounded-xl border bg-card p-3">
          <Avatar name={coachName} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{coachName}</p>
            <p className="truncate text-xs text-muted-foreground">Independent coach</p>
          </div>
          <ThemeToggle />
        </div>
      </aside>

      {/* Top bar (below lg) */}
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <BrandMark to="/coach" />
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Avatar name={coachName} size="sm" />
          </div>
        </div>
        <nav
          aria-label="Coach portal"
          className="-mb-px flex gap-1 overflow-x-auto px-2 [scrollbar-width:none] sm:px-4"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'focus-ring shrink-0 rounded-t-md border-b-2 px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-foreground text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <Outlet />
      </main>
    </div>
  );
}

function SidebarLink({ item }: { item: NavItem }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          'focus-ring group relative flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
          isActive
            ? 'bg-accent text-foreground'
            : 'text-muted-foreground hover:bg-accent hover:text-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              aria-hidden
              className="absolute top-2 bottom-2 -left-4 w-0.5 rounded-r bg-brand"
            />
          )}
          <Icon className="size-4" aria-hidden />
          {item.label}
        </>
      )}
    </NavLink>
  );
}
