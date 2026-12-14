import { DynamoDBClient, type DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { Module, type Provider } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { OrderCreator, type OrderCreatorWriter } from './application/order-creator.service';
import { OrderDeleter } from './application/order-deleter.service';
import { OrderReader, type OrderReaderRepository } from './application/order-reader.service';
import { OrderUpdater, type OrderUpdaterRepository } from './application/order-updater.service';
import { ORDER_DELETION_REPOSITORY, type OrderDeletionRepository } from './domain/order-deletion-repository.port';
import { ORDER_READ_REPOSITORY } from './domain/order-read-repository.port';
import { ORDER_UPDATE_REPOSITORY } from './domain/order-update-repository.port';
import { ORDER_WRITER } from './domain/order-writer.port';
import { OrderTableConfig, ORDER_TABLE_CONFIG } from './infrastructure/config/order-table.config';
import { OrderExceptionFilter } from './infrastructure/http/order-exception.filter';
import { OrdersController } from './infrastructure/http/orders.controller';
import { DynamoOrderDeleter } from './infrastructure/persistence/dynamo-order-deleter';
import { DynamoOrderRepository } from './infrastructure/persistence/dynamo-order-repository';
import { DynamoOrderWriter } from './infrastructure/persistence/dynamo-order-writer';
import {
  DYNAMO_DOCUMENT_CLIENT,
  type DynamoDocumentClient,
} from './infrastructure/persistence/dynamo.providers';

/**
 * Construye el cliente compartido de DynamoDB.
 *
 * El SDK resuelve credenciales y región mediante su cadena por defecto. La
 * construcción del cliente no abre conexiones, por lo que un servicio externo
 * no disponible no impide que la aplicación termine de arrancar.
 */
function createDocumentClient(config: OrderTableConfig): DynamoDocumentClient {
  const settings: DynamoDBClientConfig = {
    region: config.region,
  };

  if (config.endpoint !== undefined && config.endpoint.length > 0) {
    settings.endpoint = config.endpoint;
  }

  const client = new DynamoDBClient(settings);
  const documentClient = DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
    },
  });

  return documentClient as unknown as DynamoDocumentClient;
}

const configurationProviders: Provider[] = [
  {
    provide: ORDER_TABLE_CONFIG,
    useFactory: (): OrderTableConfig => new OrderTableConfig(),
  },
  {
    provide: DYNAMO_DOCUMENT_CLIENT,
    useFactory: createDocumentClient,
    inject: [ORDER_TABLE_CONFIG],
  },
];

const persistenceProviders: Provider[] = [
  {
    provide: DynamoOrderWriter,
    useFactory: (client: DynamoDocumentClient, tableConfig: OrderTableConfig) =>
      new DynamoOrderWriter(client, tableConfig),
    inject: [DYNAMO_DOCUMENT_CLIENT, ORDER_TABLE_CONFIG],
  },
  {
    provide: ORDER_WRITER,
    useExisting: DynamoOrderWriter,
  },
  {
    provide: DynamoOrderRepository,
    useFactory: (client: DynamoDocumentClient, tableConfig: OrderTableConfig) =>
      new DynamoOrderRepository(client, tableConfig),
    inject: [DYNAMO_DOCUMENT_CLIENT, ORDER_TABLE_CONFIG],
  },
  {
    provide: ORDER_READ_REPOSITORY,
    useExisting: DynamoOrderRepository,
  },
  {
    provide: ORDER_UPDATE_REPOSITORY,
    useExisting: DynamoOrderRepository,
  },
  {
    provide: DynamoOrderDeleter,
    useFactory: (client: DynamoDocumentClient, tableConfig: OrderTableConfig) =>
      new DynamoOrderDeleter(client, tableConfig),
    inject: [DYNAMO_DOCUMENT_CLIENT, ORDER_TABLE_CONFIG],
  },
  {
    provide: ORDER_DELETION_REPOSITORY,
    useExisting: DynamoOrderDeleter,
  },
];

/**
 * Los casos de uso reciben exclusivamente contratos del dominio. Las fábricas
 * hacen explícita la composición y evitan que los decoradores de persistencia
 * se propaguen hacia la capa de aplicación.
 */
const applicationProviders: Provider[] = [
  {
    provide: OrderCreator,
    useFactory: (writer: OrderCreatorWriter) => new OrderCreator(writer),
    inject: [ORDER_WRITER],
  },
  {
    provide: OrderReader,
    useFactory: (repository: OrderReaderRepository) => new OrderReader(repository),
    inject: [ORDER_READ_REPOSITORY],
  },
  {
    provide: OrderUpdater,
    useFactory: (repository: OrderUpdaterRepository, reader: OrderReader) =>
      new OrderUpdater(repository, reader),
    inject: [ORDER_UPDATE_REPOSITORY, OrderReader],
  },
  {
    provide: OrderDeleter,
    useFactory: (repository: OrderDeletionRepository) => new OrderDeleter(repository),
    inject: [ORDER_DELETION_REPOSITORY],
  },
];

@Module({
  controllers: [OrdersController],
  providers: [
    ...configurationProviders,
    ...persistenceProviders,
    ...applicationProviders,
    OrderExceptionFilter,
    {
      provide: APP_FILTER,
      useExisting: OrderExceptionFilter,
    },
  ],
  exports: [OrderCreator, OrderReader, OrderUpdater, OrderDeleter],
})
export class OrdersModule {}