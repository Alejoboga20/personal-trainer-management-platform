import { Injectable, Logger } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import type { HealthResponse, ReadinessResponse } from '@ptm/shared';
import mongoose, { type Connection } from 'mongoose';

const DATABASE_PING_TIMEOUT_MS = 2_000;

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(@InjectConnection() private readonly connection: Connection) {}

  getLiveness(): HealthResponse {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: Math.round(process.uptime()),
    };
  }

  async getReadiness(): Promise<ReadinessResponse> {
    const databaseUp = await this.isDatabaseReachable();

    return {
      status: databaseUp ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      checks: { database: databaseUp ? 'up' : 'down' },
    };
  }

  private async isDatabaseReachable(): Promise<boolean> {
    const db = this.connection.db;
    if (this.connection.readyState !== mongoose.ConnectionStates.connected || !db) {
      return false;
    }

    let timer: NodeJS.Timeout | undefined;
    try {
      const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('Database ping timed out')),
          DATABASE_PING_TIMEOUT_MS,
        );
      });
      await Promise.race([db.admin().ping(), timeout]);
      return true;
    } catch (error) {
      this.logger.warn(`Database readiness check failed: ${(error as Error).message}`);
      return false;
    } finally {
      clearTimeout(timer);
    }
  }
}
