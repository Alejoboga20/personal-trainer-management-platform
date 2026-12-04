import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderRoute } from '@/test/render';

function mockFetchJson(status: number, body: unknown) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
}

const readiness = (database: 'up' | 'down') => ({
  status: database === 'up' ? 'ok' : 'error',
  timestamp: new Date().toISOString(),
  checks: { database },
});

async function expectStatus(label: string, value: string) {
  await waitFor(() => {
    const term = screen.getByText(label, { selector: 'dt' });
    expect(within(term.parentElement as HTMLElement).getByRole('definition')).toHaveTextContent(
      value,
    );
  });
}

describe('home page', () => {
  it('shows API and database as connected when the API is ready', async () => {
    const fetchMock = mockFetchJson(200, readiness('up'));

    renderRoute('/');

    expect(screen.getByRole('heading', { level: 1, name: 'Coachboard' })).toBeInTheDocument();
    await expectStatus('Database', 'Connected');
    await expectStatus('API', 'Connected');
    expect(fetchMock).toHaveBeenCalledWith(
      'http://api.test/api/v1/health/ready',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('shows the database as unavailable when readiness returns 503', async () => {
    mockFetchJson(503, readiness('down'));

    renderRoute('/');

    await expectStatus('Database', 'Unavailable');
    await expectStatus('API', 'Connected');
  });

  it('shows the API as unreachable when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    renderRoute('/');

    await expectStatus('API', 'Unreachable');
  });
});

describe('not-found page', () => {
  it('renders for unknown routes with a link home', () => {
    renderRoute('/does-not-exist');

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });
});
