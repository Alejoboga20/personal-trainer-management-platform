import { ApiProperty } from '@nestjs/swagger';
import type { DependencyStatus, HealthResponse, ReadinessResponse } from '@ptm/shared';

// Swagger representations of the contracts defined in @ptm/shared. Implementing
// the shared interfaces keeps the documentation and the contract in sync.

export class HealthResponseDto implements HealthResponse {
  @ApiProperty({ enum: ['ok'] })
  status: 'ok';

  @ApiProperty({ format: 'date-time' })
  timestamp: string;

  @ApiProperty({ description: 'Process uptime in seconds' })
  uptime: number;
}

class ReadinessChecksDto {
  @ApiProperty({ enum: ['up', 'down'] })
  database: DependencyStatus;
}

export class ReadinessResponseDto implements ReadinessResponse {
  @ApiProperty({ enum: ['ok', 'error'] })
  status: 'ok' | 'error';

  @ApiProperty({ format: 'date-time' })
  timestamp: string;

  @ApiProperty({ type: ReadinessChecksDto })
  checks: ReadinessChecksDto;
}
