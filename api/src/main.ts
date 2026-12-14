import 'reflect-metadata';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

const DEFAULT_PORT = 3000;

/**
 * Resuelve el puerto sin convertir una variable inválida en un fallo de
 * arranque. El valor por defecto mantiene el contrato local del reto.
 */
function resolvePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    new Logger('Bootstrap').warn(
      `Invalid PORT value "${rawValue}"; falling back to ${DEFAULT_PORT}.`,
    );
    return DEFAULT_PORT;
  }

  return port;
}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: false,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: false,
      },
    }),
  );

  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port, '0.0.0.0');

  new Logger('Bootstrap').log(`Orders API listening on http://localhost:${port}`);
}

void bootstrap().catch((error: unknown) => {
  const detail = error instanceof Error ? (error.stack ?? error.message) : String(error);
  new Logger('Bootstrap').error(`Unable to start Orders API: ${detail}`);
  process.exitCode = 1;
});