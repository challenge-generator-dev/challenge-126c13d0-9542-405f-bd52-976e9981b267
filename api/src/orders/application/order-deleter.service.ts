// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import * as orderDeletionPort from '../domain/order-deletion-repository.port';
import type { OrderDeletionRepository } from '../domain/order-deletion-repository.port';
import {
  OrderDomainError,
  OrderNotFoundError,
  OrderValidationError,
} from '../domain/order.errors';

const resolvedDeletionToken = (
  orderDeletionPort as unknown as {
    ORDER_DELETION_REPOSITORY_TOKEN?: string | symbol;
  }
).ORDER_DELETION_REPOSITORY_TOKEN;

export const ORDER_DELETION_REPOSITORY_TOKEN: string | symbol =
  resolvedDeletionToken ?? 'ORDER_DELETION_REPOSITORY';

/** Caso de uso de eliminación de órdenes. */
@Injectable()
export class OrderDeleter {
  constructor(
    @Optional()
    @Inject(ORDER_DELETION_REPOSITORY_TOKEN)
    private readonly repository?: OrderDeletionRepository,
  ) {}

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private isNotFoundSignal(error: unknown): boolean {
    throw new Error('TODO(reto): isNotFoundSignal');
  }

  private isMissingResult(result: unknown): boolean {
    throw new Error('TODO(reto): isMissingResult');
  }
}