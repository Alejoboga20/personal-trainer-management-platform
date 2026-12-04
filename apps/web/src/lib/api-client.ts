import { env } from './env';

/** An HTTP response outside the 2xx range. Carries the parsed body, if any. */
export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(`API request failed with status ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

async function parseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  const text = await response.text();
  return text === '' ? undefined : text;
}

/**
 * Single entry point for calls to the REST API. Paths are relative to
 * VITE_API_BASE_URL (which already includes /api/v1), e.g. `/health`.
 */
export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${env.apiBaseUrl}${path}`, { ...init, headers });
  const body = await parseBody(response);

  if (!response.ok) {
    throw new ApiError(response.status, body);
  }
  return body as T;
}

export const apiClient = {
  get: <T>(path: string, init?: RequestInit) => apiRequest<T>(path, { ...init, method: 'GET' }),
};
