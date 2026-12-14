// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';

import {
  InvalidOrderStateError,
  OrderDomainError,
  OrderNotFoundError,
  OrderValidationError,
  OrderValidationIssue,
  OrderVersionConflictError,
} from '../domain/order.errors';
import {
  Order,
  OrderItem,
  UpdateOrderInput,
  calculateTotalCents,
  canTransitionOrderStatus,
  isOrderStatus,
  toOrderItem,
} from '../domain/order.model';
import { OrderReadRepository } from '../domain/order-read-repository.port';
import { OrderUpdateRepository } from '../domain/order-update-repository.port';

export const ORDER_UPDATE_REPOSITORY_TOKEN = 'OrderUpdateRepository';
export const ORDER_UPDATER_READ_REPOSITORY_TOKEN = 'OrderReadRepository';

interface OrderReaderLike {
  getById(orderId: string): Promise<Order>;
}

interface OrderLookupLike {
  findById(orderId: string): Promise<Order | null>;
}

export type OrderUpdaterRepository = OrderUpdateRepository &
  Partial<OrderReadRepository> & {
    create?: (order: Order) => Promise<void>;
    delete?: (orderId: string) => Promise<void>;
    getById?: (orderId: string) => Promise<Order | null>;
    getOrderById?: (orderId: string) => Promise<Order | null>;
  };

@Injectable()
export class OrderUpdater {
  constructor(
    @Inject(ORDER_UPDATE_REPOSITORY_TOKEN)
    private readonly repository: OrderUpdaterRepository,
    @Optional()
    @Inject(ORDER_UPDATER_READ_REPOSITORY_TOKEN)
    private readonly readSource?: OrderReadRepository | OrderReaderLike | OrderLookupLike,
  ) {}

  async update(
    id: string,
    input: UpdateOrderInput,
    version?: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): update');
  }

  private validateItems(items: OrderItem[]): OrderValidationIssue[] {
    throw new Error('TODO(reto): validateItems');
  }

  private async loadCurrent(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): loadCurrent');
  }

  private hasFindById(
    source: OrderReadRepository | OrderReaderLike | OrderLookupLike,
  ): source is OrderReadRepository | OrderLookupLike {
    throw new Error('TODO(reto): hasFindById');
  }

  private hasGetById(
    source: OrderReadRepository | OrderReaderLike | OrderLookupLike,
  ): source is OrderReaderLike {
    throw new Error('TODO(reto): hasGetById');
  }

  private rethrowRepositoryError(
    error: unknown,
    orderId: string,
    expectedVersion: number,
  ): never {
    throw new Error('TODO(reto): rethrowRepositoryError');
  }

  private isNotFoundError(error: unknown): boolean {
    throw new Error('TODO(reto): isNotFoundError');
  }

  private isVersionConflictError(error: unknown): boolean {
    throw new Error('TODO(reto): isVersionConflictError');
  }

  private errorProperty(error: unknown, property: string): string | undefined {
    throw new Error('TODO(reto): errorProperty');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }
}

export {
  InvalidOrderStateError as InvalidOrderTransitionError,
  OrderVersionConflictError as OrderConflictError,
};