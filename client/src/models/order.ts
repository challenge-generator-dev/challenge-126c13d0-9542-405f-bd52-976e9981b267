/**
 * Modelos del contrato de órdenes consumido por el cliente.
 * Los importes siempre viajan como enteros en centavos; el formateo es responsabilidad de la vista.
 */

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPriceCents: number;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: OrderStatus;
  version: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  totalCents: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

export interface ListOrdersQuery {
  limit?: number;
  cursor?: string;
}

export const ORDER_STATUSES: readonly OrderStatus[] = ['PENDING', 'CONFIRMED', 'CANCELLED'];
export const MIN_PAGE_SIZE = 1;
export const MAX_PAGE_SIZE = 50;
export const DEFAULT_PAGE_SIZE = 20;

export function isValidOrderStatus(value: string): value is OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function computeItemsTotalCents(items: readonly OrderItem[]): number {
  return items.reduce((total, item) => total + item.quantity * item.unitPriceCents, 0);
}