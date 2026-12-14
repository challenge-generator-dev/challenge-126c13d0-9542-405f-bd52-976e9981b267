// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable } from '@nestjs/common';

import { OrderNotFoundError, OrderValidationError } from '../domain/order.errors';
import { Order, OrderPage, OrderPageQuery } from '../domain/order.model';
import { OrderReadRepository } from '../domain/order-read-repository.port';

export const ORDER_READ_REPOSITORY_TOKEN = 'OrderReadRepository';

const DEFAULT_PAGE_LIMIT = 20;

export type OrderReaderRepository = OrderReadRepository & {
  create?: (order: Order) => Promise<void>;
  update?: (order: Order) => Promise<Order>;
  delete?: (orderId: string) => Promise<void>;
};

@Injectable()
export class OrderReader {
  constructor(
    @Inject(ORDER_READ_REPOSITORY_TOKEN)
    private readonly repository: OrderReaderRepository,
  ) {}

  async getById(id: string): Promise<Order> {
    throw new Error('TODO(reto): getById');
  }

  async list(
    cursorOrLimitOrQuery?: string | number | OrderPageQuery,
    cursorOrLimit?: string | number,
  ): Promise<OrderPage> {
    throw new Error('TODO(reto): list');
  }

  private normalizePageQuery(
    cursorOrLimitOrQuery?: string | number | OrderPageQuery,
    cursorOrLimit?: string | number,
  ): OrderPageQuery {
    throw new Error('TODO(reto): normalizePageQuery');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }
}