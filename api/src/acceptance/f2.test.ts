import { GetCommand, QueryCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { Order, OrderPage } from '../orders/domain/order.model';
import {
  InvalidOrderStateError,
  OrderNotFoundError,
  OrderVersionConflictError,
} from '../orders/domain/order.errors';
import { OrderReader } from '../orders/application/order-reader.service';
import { OrderUpdater } from '../orders/application/order-updater.service';
import { DynamoOrderRepository } from '../orders/infrastructure/persistence/dynamo-order-repository';
import { PersistenceError } from '../orders/infrastructure/persistence/dynamo-order-writer';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    orderId: 'order-1',
    customerName: 'Ada Lovelace',
    items: [{ productId: 'book-1', quantity: 2, unitPriceCents: 1500 }],
    status: 'PENDING',
    totalCents: 3000,
    version: 3,
    createdAt: '2025-01-10T10:00:00.000Z',
    updatedAt: '2025-01-10T10:00:00.000Z',
    ...overrides,
  };
}

function buildRepository(send: jest.Mock): DynamoOrderRepository {
  return new DynamoOrderRepository(
    { send } as any,
    { tableName: 'orders-test' } as any,
  );
}

describe('OrderReader', () => {
  it('devuelve una orden existente', async () => {
    const order = buildOrder();
    const repository = {
      findById: jest.fn().mockResolvedValue(order),
      findPage: jest.fn(),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.getById(order.orderId)).resolves.toEqual(order);
    expect(repository.findById).toHaveBeenCalledWith(order.orderId);
  });

  it('lista las ordenes disponibles', async () => {
    const page: OrderPage = {
      items: [buildOrder()],
      nextCursor: 'next-cursor',
    };
    const repository = {
      findById: jest.fn(),
      findPage: jest.fn().mockResolvedValue(page),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.list({ limit: 2, cursor: 'current-cursor' })).resolves.toEqual(page);
    expect(repository.findPage).toHaveBeenCalledWith({
      limit: 2,
      cursor: 'current-cursor',
    });
  });

  it('informa una orden inexistente', async () => {
    const repository = {
      findById: jest.fn().mockResolvedValue(null),
      findPage: jest.fn(),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.getById('missing-order')).rejects.toBeInstanceOf(OrderNotFoundError);
  });

  it('devuelve una lista vacia cuando no hay ordenes', async () => {
    const repository = {
      findById: jest.fn(),
      findPage: jest.fn().mockResolvedValue({ items: [] }),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.list({ limit: 10 })).resolves.toEqual({ items: [] });
  });
});

describe('OrderUpdater', () => {
  it('actualiza campos permitidos de una orden existente', async () => {
    const current = buildOrder({ version: 3, status: 'PENDING' });
    const repository = {
      findById: jest.fn().mockResolvedValue(current),
      update: jest.fn().mockImplementation(async (order: Order) => order),
    };
    const updater = new OrderUpdater(repository as any);

    const result = await updater.update(current.orderId, {
      customerName: 'Grace Hopper',
      version: current.version,
    });

    expect(result.customerName).toBe('Grace Hopper');
    expect(repository.update).toHaveBeenCalledTimes(1);
    const persisted = repository.update.mock.calls[0][0] as Order;
    expect(persisted.customerName).toBe('Grace Hopper');
    expect(persisted.version).toBeGreaterThanOrEqual(current.version);
  });

  it('rechaza una transicion de estado invalida', async () => {
    const current = buildOrder({ status: 'CANCELLED', version: 2 });
    const repository = {
      findById: jest.fn().mockResolvedValue(current),
      update: jest.fn(),
    };
    const updater = new OrderUpdater(repository as any);

    await expect(
      updater.update(current.orderId, { status: 'PENDING', version: 2 }),
    ).rejects.toBeInstanceOf(InvalidOrderStateError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente al actualizar', async () => {
    const repository = {
      findById: jest.fn().mockResolvedValue(null),
      update: jest.fn(),
    };
    const updater = new OrderUpdater(repository as any);

    await expect(
      updater.update('missing-order', { customerName: 'Nuevo nombre', version: 1 }),
    ).rejects.toBeInstanceOf(OrderNotFoundError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('rechaza una version obsoleta', async () => {
    const current = buildOrder({ version: 5 });
    const conflict = new OrderVersionConflictError(current.orderId, current.version);
    const repository = {
      findById: jest.fn().mockResolvedValue(current),
      update: jest.fn().mockRejectedValue(conflict),
    };
    const updater = new OrderUpdater(repository as any);

    await expect(
      updater.update(current.orderId, {
        customerName: 'Cambio concurrente',
        version: current.version,
      }),
    ).rejects.toBeInstanceOf(OrderVersionConflictError);
    expect(repository.update).toHaveBeenCalledTimes(1);
  });
});

describe('DynamoOrderRepository', () => {
  it('lee y pagina ordenes desde DynamoDB', async () => {
    const order = buildOrder();
    const startKey = { orderId: 'order-0', entityType: 'ORDER', createdAt: '2025-01-09' };
    const lastKey = { orderId: order.orderId, entityType: 'ORDER', createdAt: order.createdAt };
    const cursor = Buffer.from(JSON.stringify(startKey), 'utf8').toString('base64url');
    const send = jest
      .fn()
      .mockResolvedValueOnce({ Item: order })
      .mockResolvedValueOnce({ Items: [order], LastEvaluatedKey: lastKey });
    const repository = buildRepository(send);

    await expect(repository.getById(order.orderId)).resolves.toEqual(order);
    expect(send.mock.calls[0][0]).toBeInstanceOf(GetCommand);

    const page = await repository.list({ limit: 2, cursor });
    const query = send.mock.calls[1][0] as QueryCommand;

    expect(query).toBeInstanceOf(QueryCommand);
    expect(query.input).toMatchObject({
      TableName: 'orders-test',
      IndexName: 'entityType-createdAt-index',
      Limit: 2,
      ExclusiveStartKey: startKey,
    });
    expect(page.items).toEqual([order]);
    expect(page.nextCursor).toBeDefined();
    expect(
      JSON.parse(Buffer.from(page.nextCursor as string, 'base64url').toString('utf8')),
    ).toEqual(lastKey);
  });

  it('actualiza con condicion de version', async () => {
    const order = buildOrder({ version: 4 });
    const updated: Order = {
      ...order,
      version: 5,
      updatedAt: '2025-01-10T11:00:00.000Z',
    };
    const send = jest.fn().mockResolvedValue({ Attributes: updated });
    const repository = buildRepository(send);

    await expect(repository.update(order, order.version)).resolves.toEqual(updated);

    const command = send.mock.calls[0][0] as UpdateCommand;
    expect(command).toBeInstanceOf(UpdateCommand);
    expect(command.input.Key).toEqual({ orderId: order.orderId });
    expect(command.input.ConditionExpression).toContain('version = :expectedVersion');
    expect(command.input.ExpressionAttributeValues).toMatchObject({
      ':expectedVersion': 4,
    });
  });

  it('traduce una lectura fallida a error de persistencia', async () => {
    const cause = new Error('timeout de lectura');
    const send = jest.fn().mockRejectedValue(cause);
    const repository = buildRepository(send);

    const error = await repository.getById('order-1').catch((caught) => caught);

    expect(error).toBeInstanceOf(PersistenceError);
    expect((error as Error).cause).toBe(cause);
  });

  it('traduce una condicion de version fallida a conflicto', async () => {
    const order = buildOrder({ version: 7 });
    const conditionalError = Object.assign(new Error('conditional check failed'), {
      name: 'ConditionalCheckFailedException',
    });
    const send = jest.fn().mockRejectedValue(conditionalError);
    const repository = buildRepository(send);

    const error = await repository
      .update(order, order.version)
      .catch((caught) => caught);

    expect(error).toBeInstanceOf(OrderVersionConflictError);
    expect((error as OrderVersionConflictError).expectedVersion).toBe(7);
  });
});