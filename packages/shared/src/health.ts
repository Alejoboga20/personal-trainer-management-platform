/** Response of `GET /api/v1/health` (liveness). */
export interface HealthResponse {
  status: 'ok';
  /** ISO-8601 timestamp of when the response was produced. */
  timestamp: string;
  /** Process uptime in seconds. */
  uptime: number;
}

export type DependencyStatus = 'up' | 'down';

/** Response of `GET /api/v1/health/ready` (readiness). */
export interface ReadinessResponse {
  status: 'ok' | 'error';
  timestamp: string;
  checks: {
    database: DependencyStatus;
  };
}
