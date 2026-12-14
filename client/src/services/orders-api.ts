import type {
  CreateOrderInput,
  ListOrdersQuery,
  Order,
  OrderPage,
  UpdateOrderInput,
} from '../models/order';
import { MAX_PAGE_SIZE, MIN_PAGE_SIZE } from '../models/order';

/**
 * Puerto de acceso a órdenes. Los componentes dependen únicamente de esta interfaz,
 * de modo que las pruebas pueden sustituirla por un doble sin tocar fetch.
 */
export interface OrdersApi {
  createOrder(input: CreateOrderInput): Promise<Order>;
  listOrders(query?: ListOrdersQuery): Promise<OrderPage>;
  getOrder(orderId: string): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(orderId: string): Promise<void>;
}

const DEFAULT_API_URL = 'http://localhost:3000';

export class OrdersApiError extends Error {
  readonly status: number;
  readonly payload: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = 'OrdersApiError';
    this.status = status;
    this.payload = payload;
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

function resolveBaseUrl(): string {
  const configured: string | undefined = import.meta.env.VITE_API_URL;
  const base = configured && configured.trim().length > 0 ? configured.trim() : DEFAULT_API_URL;
  return base.replace(/\/+$/, '');
}

function extractMessage(payload: unknown): string | undefined {
  if (typeof payload === 'string' && payload.length > 0) {
    return payload;
  }
  if (payload && typeof payload === 'object' && 'message' in payload) {
    const message = (payload as { message?: unknown }).message;
    if (typeof message === 'string' && message.length > 0) {
      return message;
    }
  }
  return undefined;
}

function buildListPath(query?: ListOrdersQuery): string {
  const params = new URLSearchParams();
  if (query?.limit !== undefined) {
    if (!Number.isInteger(query.limit) || query.limit < MIN_PAGE_SIZE || query.limit > MAX_PAGE_SIZE) {
      throw new RangeError(`limit debe ser un entero entre ${MIN_PAGE_SIZE} y ${MAX_PAGE_SIZE}`);
    }
    params.set('limit', String(query.limit));
  }
  if (query?.cursor !== undefined && query.cursor.length > 0) {
    params.set('cursor', query.cursor);
  }
  const serialized = params.toString();
  return serialized.length > 0 ? `/orders?${serialized}` : '/orders';
}

class HttpOrdersApi implements OrdersApi {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    return this.request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  async listOrders(query?: ListOrdersQuery): Promise<OrderPage> {
    return this.request<OrderPage>(buildListPath(query), { method: 'GET' });
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.request<Order>(`/orders/${encodeURIComponent(orderId)}`, { method: 'GET' });
  }

  async updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order> {
    return this.request<Order>(`/orders/${encodeURIComponent(orderId)}`, {
      method: 'PUT',
      body: JSON.stringify(input),
    });
  }

  async deleteOrder(orderId: string): Promise<void> {
    await this.request<void>(`/orders/${encodeURIComponent(orderId)}`, { method: 'DELETE' });
  }

  private async request<T>(path: string, init: RequestInit): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');
    if (init.body !== undefined) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(`${this.baseUrl}${path}`, { ...init, headers });

    if (!response.ok) {
      throw await this.toError(response);
    }
    if (response.status === 204) {
      return undefined as T;
    }

    const raw = await response.text();
    if (raw.length === 0) {
      return undefined as T;
    }
    return JSON.parse(raw) as T;
  }

  private async toError(response: Response): Promise<OrdersApiError> {
    const raw = await response.text();
    let payload: unknown;
    if (raw.length > 0) {
      try {
        payload = JSON.parse(raw);
      } catch {
        payload = raw;
      }
    }
    const message = extractMessage(payload) ?? `La API de órdenes respondió con estado ${response.status}`;
    return new OrdersApiError(message, response.status, payload);
  }
}

export function createOrdersApi(baseUrl: string = resolveBaseUrl()): OrdersApi {
  return new HttpOrdersApi(baseUrl.replace(/\/+$/, ''));
}

export const ordersApi: OrdersApi = createOrdersApi();