import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  afterEach(() => {
    document.documentElement.className = '';
    localStorage.clear();
  });

  it('switches between dark and light, persists the choice and keeps toggles in sync', async () => {
    document.documentElement.classList.add('dark');
    const user = userEvent.setup();
    render(
      <>
        <ThemeToggle />
        <ThemeToggle />
      </>,
    );

    const [first] = screen.getAllByRole('button', { name: 'Switch to light theme' });
    await user.click(first!);

    expect(document.documentElement).not.toHaveClass('dark');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(screen.getAllByRole('button', { name: 'Switch to dark theme' })).toHaveLength(2);
  });
});
