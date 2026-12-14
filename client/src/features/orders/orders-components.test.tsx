// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';

import { cleanup, screen, waitFor, within } from '@testing-library/react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Order } from '../../models/order';
import { OrdersApiError } from '../../services/orders-api';
import { CreateOrderForm } from './CreateOrderForm';
import { DeleteOrderButton } from './DeleteOrderButton';
import { OrdersPanel } from './OrdersPanel';

// El doble reemplaza el puerto HTTP: ninguna prueba necesita red, AWS ni credenciales.
const apiDouble = vi.hoisted(() => ({
  createOrder: vi.fn(),
  listOrders: vi.fn(),
  getOrder: vi.fn(),
  updateOrder: vi.fn(),
  deleteOrder: vi.fn(),
}));

vi.mock('../../services/orders-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/orders-api')>();

  return {
    ...actual,
    createOrdersApi: () => apiDouble,
    ordersApi: apiDouble,
    default: apiDouble,
  };
});

type UserSession = ReturnType<typeof userEvent.setup>;

function makeOrder(overrides: Partial<Order> = {}): Order {
  return {
    orderId: 'order-1',
    customerName: 'Ada Lovelace',
    items: [{ productId: 'sku-1', quantity: 2, unitPriceCents: 1250 }],
    status: 'PENDING',
    totalCents: 2500,
    version: 3,
    createdAt: '2026-01-10T10:00:00.000Z',
    updatedAt: '2026-01-10T10:00:00.000Z',
    ...overrides,
  };
}

function buttonLabel(button: HTMLElement): string {
  return `${button.getAttribute('aria-label') ?? ''} ${button.textContent ?? ''}`.trim();
}

function findButtonByLabel(pattern: RegExp): HTMLElement | undefined {
  return screen.queryAllByRole('button').find((button) => pattern.test(buttonLabel(button)));
}

async function replaceInput(
  user: UserSession,
  input: HTMLElement,
  value: string,
): Promise<void> {
  await user.clear(input);
  await user.type(input, value);
}

async function fillValidOrderForm(user: UserSession): Promise<void> {
  await user.type(screen.getByLabelText(/^nombre del cliente/i), 'Ada Lovelace');
  await user.type(screen.getByLabelText(/^producto|^id del producto/i), 'sku-1');

  const quantity = screen.getByLabelText(/^cantidad/i);
  await user.clear(quantity);
  await user.type(quantity, '2');

  await user.type(screen.getByLabelText(/^precio/i), '1250');
}

function orderSubmitButton(): HTMLElement {
  const button = findButtonByLabel(/crear|registrar|enviar|agregar orden|guardar orden/i);

  if (!button) {
    throw new Error('No se encontró el botón para crear la orden.');
  }

  return button;
}

async function waitForOrderReference(): Promise<void> {
  await waitFor(() => {
    expect(screen.queryAllByText(/order-1|Ada Lovelace/i).length).toBeGreaterThan(0);
  });
}

async function openOrderDetail(user: UserSession): Promise<void> {
  let button =
    findButtonByLabel(/ver detalle|consultar|detalle|ver orden/i) ??
    findButtonByLabel(/editar/i);

  if (!button) {
    const reference = screen.queryAllByText(/order-1|Ada Lovelace/i)[0];
    const container = reference?.closest('li, tr, article');
    button = container
      ? within(container as HTMLElement).queryAllByRole('button')[0]
      : undefined;
  }

  if (!button) {
    throw new Error('No se encontró una acción para abrir el detalle de la orden.');
  }

  await user.click(button);
}

async function editableCustomerInput(user: UserSession): Promise<HTMLInputElement> {
  let input = screen.queryByDisplayValue('Ada Lovelace') as HTMLInputElement | null;

  if (!input) {
    const editButton = findButtonByLabel(/editar/i);
    if (editButton) {
      await user.click(editButton);
    }
    input = (await screen.findByDisplayValue('Ada Lovelace')) as HTMLInputElement;
  }

  if (input.readOnly || input.disabled) {
    const editButton = findButtonByLabel(/editar/i);
    if (!editButton) {
      throw new Error('El detalle no ofrece una acción para habilitar la edición.');
    }
    await user.click(editButton);
    input = (await screen.findByDisplayValue('Ada Lovelace')) as HTMLInputElement;
  }

  return input;
}

function saveOrderButton(): HTMLElement {
  const button =
    findButtonByLabel(/guardar cambios|guardar orden/i) ??
    findButtonByLabel(/actualizar orden/i) ??
    findButtonByLabel(/^\s*guardar\s*$/i) ??
    findButtonByLabel(/^\s*actualizar\s*$/i);

  if (!button) {
    throw new Error('No se encontró el botón para guardar la orden.');
  }

  return button;
}

async function confirmDeletionButton(): Promise<HTMLElement> {
  await waitFor(() => {
    expect(findButtonByLabel(/cancelar|volver/i)).toBeTruthy();
  });

  const buttons = screen.queryAllByRole('button');
  const explicit = buttons.find((button) =>
    /confirmar|aceptar|eliminar definitivamente/i.test(buttonLabel(button)),
  );

  if (explicit) {
    return explicit;
  }

  const candidates = buttons.filter(
    (button) => !/cancelar|volver/i.test(buttonLabel(button)),
  );
  const confirmation = candidates[candidates.length - 1];

  if (!confirmation) {
    throw new Error('No se encontró la confirmación de eliminación.');
  }

  return confirmation;
}

describe('CreateOrderForm', () => {
  it('valida el envío, normaliza los ítems y notifica la orden creada', async () => {
    const createdOrder = makeOrder();
    const onCreated = vi.fn();
    const user = userEvent.setup();
    apiDouble.createOrder.mockResolvedValue(createdOrder);

    render(<CreateOrderForm onCreated={onCreated} />);

    await user.click(orderSubmitButton());
    expect(apiDouble.createOrder).not.toHaveBeenCalled();

    await fillValidOrderForm(user);
    await user.click(orderSubmitButton());

    await waitFor(() => {
      expect(apiDouble.createOrder).toHaveBeenCalledTimes(1);
    });

    expect(apiDouble.createOrder).toHaveBeenCalledWith({
      customerName: 'Ada Lovelace',
      items: [{ productId: 'sku-1', quantity: 2, unitPriceCents: 1250 }],
    });

    await waitFor(() => {
      expect(onCreated).toHaveBeenCalledWith(createdOrder);
    });
  });

  it('conserva los datos capturados cuando la API rechaza la creación', async () => {
    const user = userEvent.setup();
    apiDouble.createOrder.mockRejectedValue(
      new Error('El servidor rechazó la orden por datos inconsistentes.'),
    );

    render(<CreateOrderForm />);

    await fillValidOrderForm(user);
    await user.click(orderSubmitButton());

    expect(
      await screen.findByText(/servidor rechazó la orden/i),
    ).toBeTruthy();

    expect(screen.getByLabelText(/^nombre del cliente/i)).toHaveValue('Ada Lovelace');
    expect(screen.getByLabelText(/^producto|^id del producto/i)).toHaveValue('sku-1');
    expect((screen.getByLabelText(/^cantidad/i) as HTMLInputElement).value).toBe('2');
    expect((screen.getByLabelText(/^precio/i) as HTMLInputElement).value).toBe('1250');
    expect(orderSubmitButton()).toBeEnabled();
  });
});

describe('OrdersPanel', () => {
  it('carga y representa las órdenes devueltas por la API', async () => {
    apiDouble.listOrders.mockResolvedValue({ items: [makeOrder()] });

    render(<OrdersPanel />);

    await waitForOrderReference();
    expect(apiDouble.listOrders).toHaveBeenCalled();
  });

  it('representa el estado vacío sin inventar órdenes', async () => {
    apiDouble.listOrders.mockResolvedValue({ items: [] });

    render(<OrdersPanel />);

    expect(
      await screen.findByText(
        /no hay|no se encontraron|sin órdenes|aún no|vacío|0 órdenes/i,
      ),
    ).toBeTruthy();
  });

  it('carga el detalle y guarda la edición enviando la versión vigente', async () => {
    const original = makeOrder();
    const updated = makeOrder({
      customerName: 'Ada Byron',
      version: 4,
      updatedAt: '2026-01-10T11:00:00.000Z',
    });
    const user = userEvent.setup();

    apiDouble.listOrders
      .mockResolvedValueOnce({ items: [original] })
      .mockResolvedValue({ items: [updated] });
    apiDouble.getOrder
      .mockResolvedValueOnce(original)
      .mockResolvedValue(updated);
    apiDouble.updateOrder.mockResolvedValue(updated);

    render(<OrdersPanel />);

    await waitForOrderReference();
    await openOrderDetail(user);

    const customerInput = await editableCustomerInput(user);
    await replaceInput(user, customerInput, 'Ada Byron');
    await user.click(saveOrderButton());

    await waitFor(() => {
      expect(apiDouble.updateOrder).toHaveBeenCalledTimes(1);
    });

    expect(apiDouble.updateOrder).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        customerName: 'Ada Byron',
        version: 3,
      }),
    );

    await waitFor(() => {
      const editedValue = screen.queryByDisplayValue('Ada Byron');
      const visibleValue = screen.queryByText('Ada Byron');
      expect(editedValue ?? visibleValue).toBeTruthy();
    });
  });

  it('mantiene la edición local y explica el conflicto de versión', async () => {
    const original = makeOrder();
    const user = userEvent.setup();

    apiDouble.listOrders.mockResolvedValue({ items: [original] });
    apiDouble.getOrder.mockResolvedValue(original);
    apiDouble.updateOrder.mockRejectedValue(
      new OrdersApiError('La orden cambió en otra sesión; recarga el detalle.', 409),
    );

    render(<OrdersPanel />);

    await waitForOrderReference();
    await openOrderDetail(user);

    const customerInput = await editableCustomerInput(user);
    await replaceInput(user, customerInput, 'Nombre local sin perder');
    await user.click(saveOrderButton());

    expect(
      await screen.findByText(/cambió|conflicto|recarga|modificad/i),
    ).toBeTruthy();

    expect(apiDouble.updateOrder).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        customerName: 'Nombre local sin perder',
        version: 3,
      }),
    );
    expect(screen.getByDisplayValue('Nombre local sin perder')).toBeTruthy();
  });
});

describe('DeleteOrderButton', () => {
  it('no elimina al cancelar y solo notifica después de confirmar un borrado exitoso', async () => {
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    apiDouble.deleteOrder.mockResolvedValue(undefined);

    render(<DeleteOrderButton orderId="order-1" onDeleted={onDeleted} />);

    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    expect(apiDouble.deleteOrder).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /cancelar|volver/i }));
    expect(apiDouble.deleteOrder).not.toHaveBeenCalled();
    expect(onDeleted).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    await user.click(await confirmDeletionButton());

    await waitFor(() => {
      expect(apiDouble.deleteOrder).toHaveBeenCalledWith('order-1');
    });
    await waitFor(() => {
      expect(onDeleted).toHaveBeenCalledWith('order-1');
    });
  });

  it('mantiene visible el estado y no notifica el borrado cuando la API falla', async () => {
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    apiDouble.deleteOrder.mockRejectedValue(
      new Error('No se pudo eliminar la orden en el servidor.'),
    );

    render(<DeleteOrderButton orderId="order-1" onDeleted={onDeleted} />);

    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    await user.click(await confirmDeletionButton());

    expect(
      await screen.findByText(/no se pudo eliminar la orden/i),
    ).toBeTruthy();
    expect(apiDouble.deleteOrder).toHaveBeenCalledWith('order-1');
    expect(onDeleted).not.toHaveBeenCalled();
    expect(screen.queryAllByRole('button').length).toBeGreaterThan(0);
  });
});

beforeEach(() => {
  Object.values(apiDouble).forEach((mock) => mock.mockReset());
});

afterEach(() => {
  cleanup();
});