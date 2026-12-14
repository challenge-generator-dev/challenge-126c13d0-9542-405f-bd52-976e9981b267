// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  computeItemsTotalCents,
  DEFAULT_PAGE_SIZE,
  isValidOrderStatus,
  ORDER_STATUSES,
  type Order,
  type OrderItem,
  type OrderStatus,
  type UpdateOrderInput,
} from '../../models/order';
import { createOrdersApi, type OrdersApi } from '../../services/orders-api';
import { DeleteOrderButton } from './DeleteOrderButton';

interface EditableItem {
  productId: string;
  quantity: string;
  unitPriceCents: string;
}

interface OrderDraft {
  customerName: string;
  status: OrderStatus;
  items: EditableItem[];
}

const API_BASE_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3000';
const ordersApi: OrdersApi = createOrdersApi(API_BASE_URL);

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }
  }
  return fallback;
}

function isConflictError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }
  if ('isConflict' in error && (error as { isConflict?: unknown }).isConflict === true) {
    return true;
  }
  return 'status' in error && (error as { status?: unknown }).status === 409;
}

function toDraft(order: Order): OrderDraft {
  return {
    customerName: order.customerName,
    status: order.status,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: String(item.quantity),
      unitPriceCents: String(item.unitPriceCents),
    })),
  };
}

function normalizeEditableItems(items: EditableItem[]): { items: OrderItem[]; error?: string } {
  if (items.length === 0) {
    return { items: [], error: 'La orden debe conservar al menos un item.' };
  }

  const normalized: OrderItem[] = [];
  for (const [index, item] of items.entries()) {
    const productId = item.productId.trim();
    const quantity = Number(item.quantity);
    const unitPriceCents = Number(item.unitPriceCents);

    if (!productId || item.quantity.trim().length === 0 || item.unitPriceCents.trim().length === 0) {
      return { items: [], error: `Completa todos los datos del item ${index + 1}.` };
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return {
        items: [],
        error: `La cantidad del item ${index + 1} debe ser un entero mayor o igual que 1.`,
      };
    }
    if (!Number.isInteger(unitPriceCents) || unitPriceCents < 0) {
      return {
        items: [],
        error: `El precio del item ${index + 1} debe ser un entero en centavos mayor o igual que 0.`,
      };
    }
    normalized.push({ productId, quantity, unitPriceCents });
  }

  return { items: normalized };
}

function formatCents(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 2,
  }).format(value / 100);
}

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('es-CO');
}

export function OrdersPanel(): JSX.Element {
  throw new Error('TODO(reto): OrdersPanel');
}

export default OrdersPanel;