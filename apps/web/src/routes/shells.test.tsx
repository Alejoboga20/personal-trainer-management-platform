import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderRoute } from '@/test/render';

describe('Coach Portal', () => {
  it('renders the dashboard inside the coach shell', () => {
    renderRoute('/coach');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Good morning, Alex' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Needs attention' })).toBeInTheDocument();

    // The sidebar and the compact top bar both render; CSS shows one per breakpoint.
    for (const nav of screen.getAllByRole('navigation', { name: 'Coach portal' })) {
      expect(within(nav).getByRole('link', { name: /dashboard/i })).toHaveAttribute(
        'aria-current',
        'page',
      );
    }
  });

  it('shows a placeholder for sections that are not built yet', () => {
    renderRoute('/coach/students');

    expect(screen.getByRole('heading', { level: 1, name: 'Students' })).toBeInTheDocument();
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
  });
});

describe('Student App', () => {
  it('renders today’s session inside the student shell', () => {
    renderRoute('/student');

    expect(screen.getByRole('heading', { level: 1, name: /ready to train/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start session' })).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Student app' });
    expect(within(nav).getByRole('link', { name: /today/i })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getAllByRole('link')).toHaveLength(4);
  });
});

describe('UI showcase', () => {
  it('is available in development builds', async () => {
    renderRoute('/dev/ui');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'UI foundation' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
  });
});
