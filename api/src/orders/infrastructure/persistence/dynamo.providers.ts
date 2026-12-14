import { Provider } from '@nestjs/common';
import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  DEFAULT_AWS_REGION,
  DEFAULT_DYNAMODB_ENDPOINT,
  ORDER_TABLE_CONFIG,
  ORDER_TABLE_CONFIG_TOKEN,
  OrderTableConfig,
  createOrderTableConfig,
  orderTableConfigProvider,
} from '../config/order-table.config';

/** Token con el que los adaptadores reciben el DocumentClient. */
export const DYNAMO_DOCUMENT_CLIENT_TOKEN = Symbol(
  'DYNAMO_DOCUMENT_CLIENT_TOKEN',
);
export const DYNAMO_DOCUMENT_CLIENT = DYNAMO_DOCUMENT_CLIENT_TOKEN;
export const DYNAMODB_DOCUMENT_CLIENT_TOKEN = DYNAMO_DOCUMENT_CLIENT_TOKEN;
export const DYNAMODB_DOCUMENT_CLIENT = DYNAMO_DOCUMENT_CLIENT_TOKEN;

/**
 * Alias del tipo DocumentClient para los adaptadores que lo tipan por nombre.
 * Se exporta como tipo para no crear un valor en tiempo de ejecución.
 */
export type DynamoDocumentClient = DynamoDBDocumentClient;

export {
  ORDER_TABLE_CONFIG,
  ORDER_TABLE_CONFIG_TOKEN,
  orderTableConfigProvider,
};

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

/**
 * Crea el cliente documental sin ejecutar operaciones de red.
 *
 * Las credenciales se omiten deliberadamente: el SDK utiliza su cadena de
 * proveedores por defecto. El endpoint local permite desarrollar con
 * DynamoDB Local y puede sustituirse mediante configuración o entorno.
 */
export function createDynamoDocumentClient(
  config?: OrderTableConfig,
): DynamoDBDocumentClient {
  const fallback = createOrderTableConfig();
  const region =
    firstNonBlank(config?.region, fallback.region) ?? DEFAULT_AWS_REGION;
  const endpoint =
    firstNonBlank(config?.endpoint, fallback.endpoint) ??
    DEFAULT_DYNAMODB_ENDPOINT;

  const clientConfig: DynamoDBClientConfig = { region };
  if (endpoint.length > 0) {
    clientConfig.endpoint = endpoint;
  }

  const client = new DynamoDBClient(clientConfig);

  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/**
 * La configuración se inyecta de forma opcional para que un módulo que solo
 * registre este proveedor siga arrancando con los valores locales por defecto.
 */
export const dynamoDocumentClientProvider: Provider = {
  provide: DYNAMO_DOCUMENT_CLIENT_TOKEN,
  inject: [{ token: ORDER_TABLE_CONFIG_TOKEN, optional: true }],
  useFactory: (config?: OrderTableConfig): DynamoDBDocumentClient =>
    createDynamoDocumentClient(config),
};

export const dynamoDBDocumentClientProvider = dynamoDocumentClientProvider;

/** Conjunto autocontenido: configuración de tabla y cliente documental. */
export const dynamoProviders: Provider[] = [
  orderTableConfigProvider,
  dynamoDocumentClientProvider,
];

export const dynamoPersistenceProviders = dynamoProviders;
export const ordersDynamoProviders = dynamoProviders;