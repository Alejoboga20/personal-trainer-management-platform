import { NavLink, Outlet } from 'react-router';
import { BrandMark } from '@/components/brand-mark';
import { ThemeToggle } from '@/components/theme-toggle';
import { APP_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';

const links = [
  { to: '/coach', label: 'Coach', suffix: ' Portal' },
  { to: '/student', label: 'Student', suffix: ' App' },
  ...(import.meta.env.DEV ? [{ to: '/dev/ui', label: 'UI', suffix: '' }] : []),
];

/** Shell for public and internal pages outside the two product experiences. */
export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <BrandMark />
          <nav aria-label="Main" className="flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'focus-ring rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                    isActive
                      ? 'bg-accent text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {link.label}
                <span className="hidden sm:inline">{link.suffix}</span>
              </NavLink>
            ))}
            <ThemeToggle className="ml-1" />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-20">
        <Outlet />
      </main>
      <footer className="border-t">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 text-xs text-muted-foreground sm:px-6">
          {APP_NAME} · development build
        </div>
      </footer>
    </div>
  );
}
