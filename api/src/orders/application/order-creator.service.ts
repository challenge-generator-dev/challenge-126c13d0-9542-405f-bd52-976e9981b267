// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { OrderValidationError, OrderValidationIssue } from '../domain/order.errors';
import {
  CreateOrderInput,
  Order,
  OrderItem,
  calculateTotalCents,
  toOrderItem,
} from '../domain/order.model';
import { OrderWriterPort } from '../domain/order-writer.port';

export const ORDER_WRITER_PORT_TOKEN = 'OrderWriterPort';

export type OrderCreatorWriter = OrderWriterPort & {
  put?: (order: Order) => Promise<void>;
};

@Injectable()
export class OrderCreator {
  constructor(
    @Inject(ORDER_WRITER_PORT_TOKEN)
    private readonly writer: OrderCreatorWriter,
  ) {}

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  private validate(input: CreateOrderInput): OrderValidationIssue[] {
    throw new Error('TODO(reto): validate');
  }

  private validateItem(
    item: OrderItem,
    index: number,
    issues: OrderValidationIssue[],
  ): void {
    throw new Error('TODO(reto): validateItem');
  }
}

export { OrderValidationError as ValidationError };