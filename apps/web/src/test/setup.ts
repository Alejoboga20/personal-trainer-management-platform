import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Tests never reach a real API: lib/env reads this at import time.
vi.stubEnv('VITE_API_BASE_URL', 'http://api.test/api/v1');

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
