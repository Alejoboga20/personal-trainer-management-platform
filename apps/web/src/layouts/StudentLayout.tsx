import {
  CalendarCheckIcon,
  HistoryIcon,
  type LucideIcon,
  TrendingUpIcon,
  UserIcon,
} from 'lucide-react';
import { NavLink, Outlet } from 'react-router';
import { BrandMark } from '@/components/brand-mark';
import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: '/student', label: 'Today', icon: CalendarCheckIcon, end: true },
  { to: '/student/history', label: 'History', icon: HistoryIcon },
  { to: '/student/progress', label: 'Progress', icon: TrendingUpIcon },
  { to: '/student/profile', label: 'Profile', icon: UserIcon },
];

/**
 * Student App shell (mobile-first): one narrow column, sticky top bar and a fixed bottom
 * tab bar within thumb reach. On wide screens the column stays phone-width.
 */
export function StudentLayout() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col sm:border-x">
      <header className="sticky top-0 z-40 border-b bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-5">
          <BrandMark to="/student" />
          <Avatar name="Sofia Reyes" size="sm" />
        </div>
      </header>

      <main className="flex-1 px-5 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))]">
        <Outlet />
      </main>

      <nav
        aria-label="Student app"
        className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:border-x"
      >
        <ul className="grid grid-cols-4">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'focus-ring flex h-16 flex-col items-center justify-center gap-1 rounded-lg text-[0.6875rem] font-medium transition-colors',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden />
                    {label}
                    <span
                      aria-hidden
                      className={cn(
                        'size-1 rounded-full',
                        isActive ? 'bg-brand' : 'bg-transparent',
                      )}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
