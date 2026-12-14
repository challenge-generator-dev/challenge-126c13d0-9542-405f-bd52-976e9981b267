// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useId, useState, type FormEvent } from 'react';
import {
  computeItemsTotalCents,
  type CreateOrderInput,
  type Order,
  type OrderItem,
} from '../../models/order';
import { createOrdersApi, type OrdersApi } from '../../services/orders-api';

export interface CreateOrderFormProps {
  onCreated?: (order: Order) => void;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPriceCents: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3000';
const ordersApi: OrdersApi = createOrdersApi(API_BASE_URL);

function emptyItem(): ItemDraft {
  return { productId: '', quantity: '1', unitPriceCents: '' };
}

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

function normalizeItems(drafts: ItemDraft[]): { items: OrderItem[]; error?: string } {
  const meaningfulDrafts = drafts.filter(
    (draft) =>
      draft.productId.trim().length > 0 ||
      draft.quantity.trim().length > 0 ||
      draft.unitPriceCents.trim().length > 0,
  );

  if (meaningfulDrafts.length === 0) {
    return { items: [], error: 'Agrega al menos un item a la orden.' };
  }

  const items: OrderItem[] = [];
  for (const [index, draft] of meaningfulDrafts.entries()) {
    const productId = draft.productId.trim();
    const quantity = Number(draft.quantity);
    const unitPriceCents = Number(draft.unitPriceCents);

    if (!productId || draft.quantity.trim().length === 0 || draft.unitPriceCents.trim().length === 0) {
      return {
        items: [],
        error: `Completa el producto, la cantidad y el precio del item ${index + 1}.`,
      };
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

    items.push({ productId, quantity, unitPriceCents });
  }

  return { items };
}

export function CreateOrderForm({ onCreated }: CreateOrderFormProps): JSX.Element {
  throw new Error('TODO(reto): CreateOrderForm');
}

export default CreateOrderForm;