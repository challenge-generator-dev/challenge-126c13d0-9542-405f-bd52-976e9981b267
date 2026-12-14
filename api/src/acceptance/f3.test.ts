import { OrderDeleter } from '../orders/application/order-deleter.service';
import { OrderDeletionRepository } from '../orders/domain/order-deletion-repository.port';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../orders/domain/order.errors';
import { PersistenceError } from '../orders/infrastructure/persistence/dynamo-order-writer';

describe('OrderDeleter', () => {
  it('elimina una orden existente', async () => {
    const repository: OrderDeletionRepository = {
      delete: jest.fn().mockResolvedValue(undefined),
    };
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete('order-1')).resolves.toBeUndefined();
    expect(repository.delete).toHaveBeenCalledTimes(1);
    expect(repository.delete).toHaveBeenCalledWith('order-1');
  });

  it('rechaza un identificador vacio', async () => {
    const repository: OrderDeletionRepository = {
      delete: jest.fn(),
    };
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete('   ')).rejects.toBeInstanceOf(OrderValidationError);
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente', async () => {
    const repository: OrderDeletionRepository = {
      delete: jest.fn().mockRejectedValue(new OrderNotFoundError('missing-order')),
    };
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete('missing-order')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(repository.delete).toHaveBeenCalledWith('missing-order');
  });

  it('propaga un fallo de persistencia sin reportar exito', async () => {
    const persistenceError = new PersistenceError('fallo al eliminar', {
      cause: new Error('timeout'),
    });
    const repository: OrderDeletionRepository = {
      delete: jest.fn().mockRejectedValue(persistenceError),
    };
    const deleter = new OrderDeleter(repository);

    const error = await deleter.delete('order-1').catch((caught) => caught);

    expect(error).toBe(persistenceError);
    expect(repository.delete).toHaveBeenCalledWith('order-1');
  });
});