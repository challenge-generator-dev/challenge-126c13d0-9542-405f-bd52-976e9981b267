import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { PutCommand } from '@aws-sdk/lib-dynamodb';

import { OrderCreator } from '../orders/application/order-creator.service';
import { OrderValidationError } from '../orders/domain/order.errors';
import { CreateOrderInput, Order } from '../orders/domain/order.model';
import { OrderWriterPort } from '../orders/domain/order-writer.port';
import {
  DynamoOrderWriter,
  OrderAlreadyExistsError,
  PersistenceError,
} from '../orders/infrastructure/persistence/dynamo-order-writer';

function validInput(): CreateOrderInput {
  return {
    customerName: 'Ada Lovelace',
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPriceCents: 1250,
      },
    ],
  };
}

function storedOrder(): Order {
  return {
    orderId: 'order-1',
    customerName: 'Ada Lovelace',
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPriceCents: 1250,
      },
    ],
    status: 'PENDING',
    totalCents: 2500,
    version: 1,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

describe('OrderCreator', () => {
  it('crea una orden valida y la entrega al puerto de escritura', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    create.mockResolvedValue(undefined);
    const writer: OrderWriterPort = { create };
    const creator = new OrderCreator(writer);

    const order = await creator.create(validInput());

    expect(order.orderId).toEqual(expect.any(String));
    expect(order.status).toBe('PENDING');
    expect(order.version).toBe(1);
    expect(order.totalCents).toBe(2500);
    expect(order.createdAt).toBe(order.updatedAt);
    expect(create).toHaveBeenCalledTimes(1);
    expect(create).toHaveBeenCalledWith(order);
  });

  it('rechaza una orden sin items', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    const creator = new OrderCreator({ create });

    await expect(
      creator.create({ customerName: 'Ada Lovelace', items: [] }),
    ).rejects.toBeInstanceOf(OrderValidationError);

    expect(create).not.toHaveBeenCalled();
  });

  it('rechaza cantidades no positivas', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    const creator = new OrderCreator({ create });
    const input = validInput();
    input.items[0].quantity = 0;

    const error = await creator
      .create(input)
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(OrderValidationError);
    expect((error as OrderValidationError).issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'items[0].quantity' }),
      ]),
    );
    expect(create).not.toHaveBeenCalled();
  });

  it('no confirma la orden si falla la escritura', async () => {
    const failure = new PersistenceError('write failed');
    const create = jest.fn<Promise<void>, [Order]>();
    create.mockRejectedValue(failure);
    const creator = new OrderCreator({ create });

    const result = await creator
      .create(validInput())
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(result).toBe(failure);
    expect(create).toHaveBeenCalledTimes(1);
  });
});

describe('DynamoOrderWriter', () => {
  it('escribe con condicion de no sobrescritura', async () => {
    const send = jest.fn();
    send.mockResolvedValue(undefined);
    const writer = new DynamoOrderWriter(
      { send },
      { tableName: 'orders-table' },
    );
    const order = storedOrder();

    await writer.put(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as PutCommand;
    expect(command).toBeInstanceOf(PutCommand);
    expect(command.input.TableName).toBe('orders-table');
    expect(command.input.Item).toEqual(
      expect.objectContaining({
        ...order,
        entityType: 'ORDER',
      }),
    );
    expect(command.input.ConditionExpression).toBe(
      'attribute_not_exists(orderId)',
    );
  });

  it('traduce una condicion fallida a orden duplicada', async () => {
    const conditionalError = new ConditionalCheckFailedException({
      message: 'The conditional request failed',
      $metadata: {},
    });
    const send = jest.fn();
    send.mockRejectedValue(conditionalError);
    const writer = new DynamoOrderWriter(
      { send },
      { tableName: 'orders-table' },
    );

    const error = await writer
      .put(storedOrder())
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(OrderAlreadyExistsError);
    expect((error as OrderAlreadyExistsError).orderId).toBe('order-1');
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('traduce un fallo del cliente a error de persistencia', async () => {
    const cause = Object.assign(new Error('socket timeout'), {
      name: 'TimeoutError',
    });
    const send = jest.fn();
    send.mockRejectedValue(cause);
    const writer = new DynamoOrderWriter(
      { send },
      { tableName: 'orders-table' },
    );

    const error = await writer
      .put(storedOrder())
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(PersistenceError);
    expect((error as PersistenceError).cause).toBe(cause);
    expect(send).toHaveBeenCalledTimes(1);
  });
});