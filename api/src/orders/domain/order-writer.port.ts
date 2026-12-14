import { Order } from './order.model';

/**
 * Token de inyección del puerto de escritura.
 *
 * Los casos de uso dependen de este token y nunca del adaptador concreto;
 * el módulo de orders decide qué implementación enlazar en cada entorno.
 */
export const ORDER_WRITER = 'ORDER_WRITER' as const;

/**
 * Alias del token del puerto de escritura usado por el módulo de orders.
 */
export const ORDER_WRITER_PORT = ORDER_WRITER;

/**
 * Puerto de persistencia para la creación de pedidos.
 *
 * Contrato esperado de la implementación:
 * - Persistir el pedido completo, incluidos totalCents y version inicial.
 * - Aplicar una escritura condicional con attribute_not_exists(orderId) para
 *   no sobrescribir un pedido existente.
 * - Traducir ConditionalCheckFailedException a un error de aplicación sin
 *   filtrar mensajes internos del SDK.
 * - Propagar los fallos de infraestructura como errores de aplicación.
 *
 * La implementación no calcula el total ni cambia el estado: recibe el
 * pedido ya validado por el caso de uso y se limita a persistirlo.
 */
export interface OrderWriterPort {
  /**
   * Crea un pedido nuevo de forma condicional.
   *
   * @param order pedido de dominio completo, con identificador y versión.
   * @throws OrderAlreadyExistsError si el identificador ya existe.
   */
  create(order: Order): Promise<void>;
}