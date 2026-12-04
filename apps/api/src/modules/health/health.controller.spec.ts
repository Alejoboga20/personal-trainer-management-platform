import { ServiceUnavailableException } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import mongoose from 'mongoose';
import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

function createConnectionMock(options: { connected: boolean; ping?: () => Promise<unknown> }) {
  return {
    readyState: options.connected
      ? mongoose.ConnectionStates.connected
      : mongoose.ConnectionStates.disconnected,
    db: { admin: () => ({ ping: options.ping ?? (() => Promise.resolve({ ok: 1 })) }) },
  };
}

async function createController(connection: ReturnType<typeof createConnectionMock>) {
  const moduleRef = await Test.createTestingModule({
    controllers: [HealthController],
    providers: [HealthService, { provide: getConnectionToken(), useValue: connection }],
  }).compile();

  return moduleRef.get(HealthController);
}

describe('HealthController', () => {
  it('reports liveness', async () => {
    const controller = await createController(createConnectionMock({ connected: false }));

    expect(controller.getLiveness()).toMatchObject({ status: 'ok', uptime: expect.any(Number) });
  });

  it('reports ready when the database answers a ping', async () => {
    const controller = await createController(createConnectionMock({ connected: true }));

    await expect(controller.getReadiness()).resolves.toMatchObject({
      status: 'ok',
      checks: { database: 'up' },
    });
  });

  it('responds 503 when the database is disconnected', async () => {
    const controller = await createController(createConnectionMock({ connected: false }));

    await expect(controller.getReadiness()).rejects.toBeInstanceOf(ServiceUnavailableException);
  });

  it('responds 503 when the database ping fails', async () => {
    const controller = await createController(
      createConnectionMock({ connected: true, ping: () => Promise.reject(new Error('boom')) }),
    );

    const error = await controller.getReadiness().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ServiceUnavailableException);
    expect((error as ServiceUnavailableException).getResponse()).toMatchObject({
      status: 'error',
      checks: { database: 'down' },
    });
  });
});
