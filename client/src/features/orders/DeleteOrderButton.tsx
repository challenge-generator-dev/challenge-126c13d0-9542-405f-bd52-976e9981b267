// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useState } from 'react';
import { createOrdersApi, type OrdersApi } from '../../services/orders-api';

export interface DeleteOrderButtonProps {
  orderId: string;
  onDeleted?: (id: string) => void;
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

export function DeleteOrderButton({
  orderId,
  onDeleted,
}: DeleteOrderButtonProps): JSX.Element {
  throw new Error('TODO(reto): DeleteOrderButton');
}

export default DeleteOrderButton;