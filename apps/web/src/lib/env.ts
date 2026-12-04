function readApiBaseUrl(): string {
  const value = import.meta.env.VITE_API_BASE_URL as string | undefined;
  if (!value) {
    throw new Error('VITE_API_BASE_URL is not set. Copy apps/web/.env.example to apps/web/.env.');
  }
  return value.replace(/\/+$/, '');
}

/** Typed, validated access to the build-time environment. */
export const env = {
  apiBaseUrl: readApiBaseUrl(),
} as const;
