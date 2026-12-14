import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  ConditionalCheckFailedException,
  DynamoDBClient,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

import { OrderTableConfig } from '../config/order-table.config';
import { Order } from '../../domain/order.model';
import { OrderWriterPort } from '../../domain/order-writer.port';
import {
  DYNAMO_DOCUMENT_CLIENT_TOKEN as DYNAMO_CLIENT_INJECTION_TOKEN,
} from './dynamo.providers';

export const DYNAMO_DOCUMENT_CLIENT_TOKEN = 'DynamoDocumentClient';
export const ORDER_TABLE_CONFIG_TOKEN = 'OrderTableConfig';

export class OrderAlreadyExistsError extends Error {
  readonly code = 'ORDER_ALREADY_EXISTS';

  constructor(
    readonly orderId: string,
    options?: ErrorOptions,
  ) {
    super('Order ' + orderId + ' already exists', options);
    this.name = 'OrderAlreadyExistsError';
  }
}

export class PersistenceError extends Error {
  readonly code = 'PERSISTENCE_ERROR';

  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'PersistenceError';
  }
}

export interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

export interface OrderTableSettings {
  tableName?: string;
  ordersTableName?: string;
  table?: string;
  name?: string;
  region?: string;
  endpoint?: string;
}

@Injectable()
export class DynamoOrderWriter implements OrderWriterPort {
  private readonly client?: DynamoCommandSender;
  private readonly tableConfig?: OrderTableConfig | OrderTableSettings;
  private fallbackClient?: DynamoCommandSender;

  constructor(
    @Optional()
    @Inject(DYNAMO_DOCUMENT_CLIENT_TOKEN)
    first?: DynamoDBDocumentClient | DynamoCommandSender | OrderTableConfig | OrderTableSettings,
    @Optional()
    @Inject(ORDER_TABLE_CONFIG_TOKEN)
    second?: DynamoDBDocumentClient | DynamoCommandSender | OrderTableConfig | OrderTableSettings,
  ) {
    const firstSender = this.extractSender(first);

    if (firstSender) {
      this.client = firstSender;
      this.tableConfig = this.asTableConfig(second);
      return;
    }

    this.client = this.extractSender(second);
    this.tableConfig = this.asTableConfig(first);
  }

  async create(order: Order): Promise<void> {
    await this.put(order);
  }

  async put(order: Order): Promise<void> {
    const command = this.buildPutCommand(order);

    try {
      await this.getSender().send(command);
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderAlreadyExistsError(order.orderId, { cause: error });
      }

      throw new PersistenceError('Failed to persist order ' + order.orderId, {
        cause: error,
      });
    }
  }

  private buildPutCommand(order: Order): PutCommand {
    return new PutCommand({
      TableName: this.resolveTableName(),
      Item: {
        ...order,
        entityType: 'ORDER',
      },
      ConditionExpression: 'attribute_not_exists(orderId)',
    });
  }

  private getSender(): DynamoCommandSender {
    if (this.client) {
      return this.client;
    }

    if (!this.fallbackClient) {
      this.fallbackClient = this.createFallbackSender();
    }

    return this.fallbackClient;
  }

  private createFallbackSender(): DynamoCommandSender {
    const region =
      process.env.AWS_REGION ?? process.env.AWS_DEFAULT_REGION ?? 'us-east-1';
    const endpoint =
      process.env.DYNAMODB_ENDPOINT ??
      process.env.AWS_ENDPOINT_URL_DYNAMODB ??
      process.env.AWS_ENDPOINT_URL;

    const baseClient = endpoint
      ? new DynamoDBClient({ region, endpoint })
      : new DynamoDBClient({ region });

    return DynamoDBDocumentClient.from(baseClient) as unknown as DynamoCommandSender;
  }

  private extractSender(candidate: unknown): DynamoCommandSender | undefined {
    if (!this.isRecord(candidate)) {
      return undefined;
    }

    if (typeof candidate.send === 'function') {
      return candidate as unknown as DynamoCommandSender;
    }

    for (const key of ['client', 'documentClient', 'instance']) {
      const nested = candidate[key];
      if (this.isRecord(nested) && typeof nested.send === 'function') {
        return nested as unknown as DynamoCommandSender;
      }
    }

    return undefined;
  }

  private asTableConfig(
    value: unknown,
  ): OrderTableConfig | OrderTableSettings | undefined {
    if (typeof value === 'string' && value.trim().length > 0) {
      return { tableName: value };
    }

    if (this.isRecord(value)) {
      return value as OrderTableConfig | OrderTableSettings;
    }

    return undefined;
  }

  private resolveTableName(): string {
    const fallback =
      process.env.ORDERS_TABLE_NAME ??
      process.env.ORDER_TABLE_NAME ??
      process.env.DYNAMODB_TABLE_NAME ??
      'orders';

    const raw: unknown = this.tableConfig;

    if (typeof raw === 'string' && raw.trim().length > 0) {
      return raw;
    }

    if (!this.isRecord(raw)) {
      return fallback;
    }

    for (const key of ['tableName', 'ordersTableName', 'table', 'name']) {
      const value = raw[key];

      if (typeof value === 'string' && value.trim().length > 0) {
        return value;
      }

      if (
        this.isRecord(value) &&
        typeof value.name === 'string' &&
        value.name.trim().length > 0
      ) {
        return value.name;
      }
    }

    return fallback;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (error instanceof ConditionalCheckFailedException) {
    return true;
  }

  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as Record<string, unknown>;
  const name = typeof candidate.name === 'string' ? candidate.name : '';
  const code = typeof candidate.code === 'string' ? candidate.code : '';
  const type = typeof candidate.__type === 'string' ? candidate.__type : '';

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    type.includes('ConditionalCheckFailedException')
  );
}