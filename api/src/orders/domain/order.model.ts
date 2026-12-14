/**
 * Modelo de dominio del pedido.
 *
 * Concentra los tipos compartidos por los puertos, los casos de uso y los
 * adaptadores, además de las reglas puras de cálculo y de transición de
 * estado. No depende de NestJS ni del SDK de DynamoDB: la capa de dominio no
 * conoce detalles de transporte ni de persistencia.
 */

/** Estados permitidos para un pedido. */
export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

/** Línea de pedido con importes expresados siempre en centavos enteros. */
export interface OrderItem {
  productId: string;
  quantity: number;
  unitPriceCents: number;
}

/** Pedido persistido. Las fechas viajan como cadenas ISO-8601. */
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

/** Datos aceptados para crear un pedido; el total lo calcula el servidor. */
export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

/**
 * Datos aceptados para actualizar un pedido.
 * `version` es la versión que el cliente leyó previamente y habilita el
 * control de concurrencia optimista del repositorio de actualización.
 */
export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: OrderStatus;
  version: number;
}

/** Parámetros de una consulta paginada de pedidos. */
export interface OrderPageQuery {
  /** Cantidad máxima de elementos; el borde HTTP limita el rango de 1 a 50. */
  limit: number;
  /** Cursor opaco entregado por una página anterior. */
  cursor?: string;
}

/** Página de pedidos; `nextCursor` se omite cuando no quedan más páginas. */
export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

/** Transiciones válidas de estado. CANCELLED es terminal. */
const ORDER_STATUS_TRANSITIONS: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['CANCELLED'],
  CANCELLED: [],
};

/** Type guard para validar valores externos antes de tratarlos como estado. */
export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === 'string' && (ORDER_STATUSES as readonly string[]).includes(value);
}

/** Indica si el estado no admite ninguna transición posterior. */
export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return ORDER_STATUS_TRANSITIONS[status].length === 0;
}

/**
 * Regla pura de transición: PENDING puede confirmarse o cancelarse,
 * CONFIRMED solo puede cancelarse y CANCELLED no admite cambios.
 */
export function canTransitionOrderStatus(from: OrderStatus, to: OrderStatus): boolean {
  return ORDER_STATUS_TRANSITIONS[from].includes(to);
}

/**
 * Calcula el total del pedido sumando quantity por unitPriceCents.
 * Trabaja solo con enteros para evitar errores de redondeo de punto flotante.
 */
export function calculateTotalCents(items: readonly OrderItem[]): number {
  return items.reduce((total, item) => total + item.quantity * item.unitPriceCents, 0);
}

/** Crea una copia normalizada de la línea con sus campos en el orden del contrato. */
export function toOrderItem(item: OrderItem): OrderItem {
  return {
    productId: item.productId,
    quantity: item.quantity,
    unitPriceCents: item.unitPriceCents,
  };
}