import { Inject, Injectable, Logger, Optional } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DeleteCommand, DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

import { Order } from '../../domain/order.model';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/order.errors';
import { OrderDeletionRepository } from '../../domain/order-deletion-repository.port';
import { OrderTableConfig } from '../config/order-table.config';
import {
  DYNAMO_DOCUMENT_CLIENT_TOKEN,
  DynamoDocumentClient,
} from './dynamo.providers';
import { PersistenceError } from './dynamo-order-writer';

type OrderId = Order['orderId'];

/** Superficie minima del cliente documental que necesita el adaptador. */
interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

/**
 * Adaptador de salida para la eliminacion condicional de pedidos en DynamoDB.
 *
 * La clave de la tabla es orderId. La condicion attribute_exists(orderId)
 * hace atomica la operacion: si el pedido ya no existe, el SDK lanza
 * ConditionalCheckFailedException y el adaptador lo traduce a
 * OrderNotFoundError para que el caso de uso responda 404.
 *
 * El cliente documental se recibe por inyeccion mediante el token del modulo
 * (DocumentClient es un alias de tipo y no existe en runtime, por eso el
 * parametro necesita @Inject). Si el modulo no lo provee, se construye de
 * forma perezosa usando la cadena de credenciales por defecto del SDK y
 * configuracion no secreta del entorno. Nunca se bloquea el arranque.
 */
@Injectable()
export class DynamoOrderDeleter implements OrderDeletionRepository {
  private readonly logger = new Logger(DynamoOrderDeleter.name);
  private readonly sender?: DynamoCommandSender;
  private readonly tableConfig?: OrderTableConfig;
  private fallbackSender?: DynamoCommandSender;

  constructor(
    @Optional()
    @Inject(DYNAMO_DOCUMENT_CLIENT_TOKEN)
    client?: DynamoDocumentClient,
    @Optional() tableConfig?: OrderTableConfig,
  ) {
    this.sender = this.extractSender(client);
    this.tableConfig = tableConfig;
  }

  async delete(orderId: OrderId): Promise<void> {
    const id = this.normalizeId(orderId);
    const command = new DeleteCommand({
      TableName: this.resolveTableName(),
      Key: { orderId: id },
      ConditionExpression: 'attribute_exists(orderId)',
      ReturnValues: 'NONE',
    });

    try {
      await this.getSender().send(command);
    } catch (error) {
      if (this.isConditionalCheckFailed(error)) {
        this.logger.warn(`No se encontro el pedido ${id} para eliminar.`);
        throw new OrderNotFoundError(id);
      }

      this.logger.error(
        `Fallo la eliminacion del pedido ${id}: ${this.errorMessage(error)}`,
      );
      throw new PersistenceError(
        'No fue posible eliminar el pedido en DynamoDB.',
        { cause: error },
      );
    }
  }

  private normalizeId(orderId: OrderId): OrderId {
    const normalized = typeof orderId === 'string' ? orderId.trim() : '';
    if (normalized.length === 0) {
      throw OrderValidationError.fromIssues([
        {
          field: 'orderId',
          message: 'El identificador del pedido es obligatorio.',
        },
      ]);
    }
    return normalized;
  }

  private getSender(): DynamoCommandSender {
    if (this.sender) {
      return this.sender;
    }
    if (!this.fallbackSender) {
      this.fallbackSender = this.createFallbackSender();
    }
    return this.fallbackSender;
  }

  private createFallbackSender(): DynamoCommandSender {
    const endpoint = this.resolveEndpoint();
    const client = new DynamoDBClient({
      region: this.resolveRegion(),
      ...(endpoint ? { endpoint } : {}),
    });
    const documentClient = DynamoDBDocumentClient.from(client, {
      marshallOptions: { removeUndefinedValues: true },
    });
    return documentClient as unknown as DynamoCommandSender;
  }

  private extractSender(candidate: unknown): DynamoCommandSender | undefined {
    if (
      this.isRecord(candidate) &&
      typeof candidate.send === 'function'
    ) {
      return candidate as unknown as DynamoCommandSender;
    }
    return undefined;
  }

  private resolveTableName(): string {
    return (
      this.configString('tableName', 'ordersTableName', 'table', 'name') ??
      this.envString(
        'ORDERS_TABLE_NAME',
        'ORDER_TABLE_NAME',
        'DYNAMODB_TABLE_NAME',
        'TABLE_NAME',
      ) ??
      'orders'
    );
  }

  private resolveRegion(): string {
    return (
      this.configString('region') ??
      this.envString('AWS_REGION', 'AWS_DEFAULT_REGION') ??
      'us-east-1'
    );
  }

  private resolveEndpoint(): string | undefined {
    return (
      this.configString('endpoint', 'dynamoDbEndpoint', 'dynamodbEndpoint') ??
      this.envString(
        'DYNAMODB_ENDPOINT',
        'AWS_ENDPOINT_URL_DYNAMODB',
        'AWS_ENDPOINT_URL',
      )
    );
  }

  private configString(...keys: string[]): string | undefined {
    const source: unknown = this.tableConfig;
    if (!this.isRecord(source)) {
      return undefined;
    }
    for (const key of keys) {
      const value = source[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  private envString(...keys: string[]): string | undefined {
    for (const key of keys) {
      const value = process.env[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  private isConditionalCheckFailed(error: unknown): boolean {
    if (!this.isRecord(error)) {
      return false;
    }
    const name = typeof error.name === 'string' ? error.name : '';
    const code = typeof error.code === 'string' ? error.code : '';
    const type = typeof error.__type === 'string' ? error.__type : '';
    return (
      name === 'ConditionalCheckFailedException' ||
      code === 'ConditionalCheckFailedException' ||
      type.includes('ConditionalCheckFailedException')
    );
  }

  private errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}