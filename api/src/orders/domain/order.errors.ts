import { OrderStatus } from './order.model';

/**
 * Errores de dominio del módulo orders.
 *
 * Los casos de uso lanzan estas variantes y el filtro HTTP de infraestructura
 * las traduce a respuestas 4xx sin exponer detalles internos de AWS. Cada
 * error conserva un código estable para que la capa de interfaz no dependa
 * del texto del mensaje.
 */

export type OrderErrorCode =
  | 'ORDER_VALIDATION_ERROR'
  | 'ORDER_INVALID_STATE'
  | 'ORDER_NOT_FOUND'
  | 'ORDER_VERSION_CONFLICT';

/** Detalle de validación asociado a un campo del contrato de entrada. */
export interface OrderValidationIssue {
  field: string;
  message: string;
}

/** Base común: fija nombre, prototipo y código para todas las variantes. */
export abstract class OrderDomainError extends Error {
  abstract readonly code: OrderErrorCode;

  protected constructor(message: string) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Variante de validación: la entrada no cumple las reglas del dominio,
 * por ejemplo items vacíos, cantidades menores que uno o importes negativos.
 */
export class OrderValidationError extends OrderDomainError {
  readonly code = 'ORDER_VALIDATION_ERROR' as const;

  constructor(
    message: string,
    readonly issues: readonly OrderValidationIssue[] = [],
  ) {
    super(message);
  }

  static fromIssues(issues: readonly OrderValidationIssue[]): OrderValidationError {
    const summary = issues.map((issue) => `${issue.field}: ${issue.message}`).join('; ');
    return new OrderValidationError(summary.length > 0 ? summary : 'Invalid order input', issues);
  }
}

/**
 * Variante de estado: se solicitó una transición no permitida, como
 * modificar un pedido CANCELLED o confirmar uno ya cancelado.
 */
export class InvalidOrderStateError extends OrderDomainError {
  readonly code = 'ORDER_INVALID_STATE' as const;

  constructor(
    readonly orderId: string,
    readonly from: OrderStatus,
    readonly to: OrderStatus,
  ) {
    super(`Order ${orderId} cannot transition from ${from} to ${to}`);
  }
}

/** Variante de existencia: el identificador no corresponde a ningún pedido. */
export class OrderNotFoundError extends OrderDomainError {
  readonly code = 'ORDER_NOT_FOUND' as const;

  constructor(readonly orderId: string) {
    super(`Order ${orderId} was not found`);
  }
}

/**
 * Variante de concurrencia: la versión enviada por el cliente ya no coincide
 * con la versión persistida, por lo que la escritura condicional fue rechazada.
 */
export class OrderVersionConflictError extends OrderDomainError {
  readonly code = 'ORDER_VERSION_CONFLICT' as const;

  constructor(
    readonly orderId: string,
    readonly expectedVersion: number,
  ) {
    super(`Order ${orderId} was modified by another request (expected version ${expectedVersion})`);
  }
}

/** Type guard para reconocer errores de dominio en filtros y manejadores. */
export function isOrderDomainError(error: unknown): error is OrderDomainError {
  return error instanceof OrderDomainError;
}