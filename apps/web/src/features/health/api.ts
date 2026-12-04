import type { ReadinessResponse } from '@ptm/shared';
import { ApiError, apiClient } from '@/lib/api-client';

/**
 * Fetch the API readiness report. A 503 still carries a readiness body (the API
 * is up but a dependency is not), so it is returned rather than thrown.
 */
export async function fetchReadiness(): Promise<ReadinessResponse> {
  try {
    return await apiClient.get<ReadinessResponse>('/health/ready');
  } catch (error) {
    if (error instanceof ApiError && error.status === 503 && isReadiness(error.body)) {
      return error.body;
    }
    throw error;
  }
}

function isReadiness(body: unknown): body is ReadinessResponse {
  return typeof body === 'object' && body !== null && 'checks' in body;
}
