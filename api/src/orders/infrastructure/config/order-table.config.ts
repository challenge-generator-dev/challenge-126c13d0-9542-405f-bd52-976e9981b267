import { Provider } from '@nestjs/common';

/** Token de inyección de la configuración de persistencia de pedidos. */
export const ORDER_TABLE_CONFIG_TOKEN = Symbol('ORDER_TABLE_CONFIG_TOKEN');
export const ORDER_TABLE_CONFIG = ORDER_TABLE_CONFIG_TOKEN;

export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_ORDERS_INDEX_NAME = 'entityType-createdAt-index';
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_DYNAMODB_ENDPOINT = 'http://localhost:8000';
export const DEFAULT_ORDER_ENTITY_TYPE = 'ORDER';

/** Valores que puede recibir la configuración sin obligar a definirlos todos. */
export interface OrderTableConfigValues {
  tableName?: string;
  indexName?: string;
  region?: string;
  endpoint?: string;
  entityType?: string;
}

function readEnvironment(...names: string[]): string | undefined {
  for (const name of names) {
    const value = process.env[name];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

/**
 * Configuración efectiva de la tabla.
 *
 * Los valores explícitos tienen prioridad sobre el entorno. La región, la
 * tabla, el índice y el endpoint local siempre tienen un valor por defecto,
 * de modo que la ausencia de variables de entorno no impide arrancar NestJS.
 */
export class OrderTableConfig {
  readonly tableName: string;
  readonly region: string;
  readonly indexName?: string;
  readonly endpoint?: string;
  readonly entityType?: string;

  constructor();
  constructor(values: OrderTableConfigValues);
  constructor(tableName: string, region?: string, endpoint?: string);
  constructor(
    valuesOrTableName: OrderTableConfigValues | string = {},
    region?: string,
    endpoint?: string,
  ) {
    const values: OrderTableConfigValues =
      typeof valuesOrTableName === 'string'
        ? { tableName: valuesOrTableName, region, endpoint }
        : valuesOrTableName;

    this.tableName =
      firstNonBlank(
        values.tableName,
        readEnvironment(
          'ORDERS_TABLE_NAME',
          'ORDERS_TABLE',
          'DYNAMODB_TABLE_NAME',
          'DYNAMODB_ORDERS_TABLE',
          'TABLE_NAME',
        ),
      ) ?? DEFAULT_ORDERS_TABLE_NAME;

    this.region =
      firstNonBlank(
        values.region,
        readEnvironment('AWS_REGION', 'AWS_DEFAULT_REGION', 'DYNAMODB_REGION'),
      ) ?? DEFAULT_AWS_REGION;

    this.indexName =
      firstNonBlank(
        values.indexName,
        readEnvironment(
          'ORDERS_TABLE_INDEX_NAME',
          'ORDER_TABLE_INDEX_NAME',
          'DYNAMODB_INDEX_NAME',
        ),
      ) ?? DEFAULT_ORDERS_INDEX_NAME;

    this.endpoint =
      firstNonBlank(
        values.endpoint,
        readEnvironment(
          'DYNAMODB_ENDPOINT',
          'DYNAMODB_LOCAL_ENDPOINT',
          'AWS_ENDPOINT_URL_DYNAMODB',
          'AWS_ENDPOINT_URL',
        ),
      ) ?? DEFAULT_DYNAMODB_ENDPOINT;

    this.entityType =
      firstNonBlank(values.entityType, readEnvironment('ORDER_ENTITY_TYPE')) ??
      DEFAULT_ORDER_ENTITY_TYPE;
  }
}

/** Construye la configuración aplicando primero los valores del proceso. */
export function createOrderTableConfig(
  overrides: OrderTableConfigValues = {},
): OrderTableConfig {
  return new OrderTableConfig(overrides);
}

/** Alias funcional útil para factorías y pruebas de integración. */
export function orderTableConfigFactory(): OrderTableConfig {
  return createOrderTableConfig();
}

/** Proveedor NestJS; no abre conexiones ni valida servicios externos. */
export const orderTableConfigProvider: Provider = {
  provide: ORDER_TABLE_CONFIG_TOKEN,
  useFactory: (): OrderTableConfig => createOrderTableConfig(),
};

export const ORDER_TABLE_CONFIG_PROVIDER = orderTableConfigProvider;