import { Order } from './order.model';

/**
 * Token de inyección del puerto de actualización.
 * Permite que el caso de uso de actualización dependa de una abstracción y
 * que el adaptador DynamoDB se reemplace por un doble en las pruebas.
 */
export const ORDER_UPDATE_REPOSITORY = 'ORDER_UPDATE_REPOSITORY' as const;

/**
 * Puerto para actualizar un pedido existente con concurrencia optimista.
 *
 * Contrato esperado de la implementación:
 * - El pedido recibido ya trae la nueva version y el nuevo updatedAt.
 * - La escritura es condicional: solo se aplica si el pedido existe y la
 *   version persistida coincide con la versión previa a la actualización.
 * - Un ConditionalCheckFailedException por versión se traduce a
 *   OrderVersionConflictError; si el pedido no existe, a OrderNotFoundError.
 * - Nunca se persiste el pedido completo a ciegas: la condición de versión es
 *   obligatoria para evitar lost updates entre peticiones concurrentes.
 * - Devuelve el pedido tal como quedó persistido, sin recalcular importes.
 *
 * La validación de transiciones de estado y el incremento de version son
 * responsabilidad del caso de uso; este puerto solo ejecuta la escritura.
 */
export interface OrderUpdateRepository {
  /**
   * Actualiza el pedido aplicando la condición de versión optimista.
   *
   * @param order pedido con los campos finales, incluida la nueva version.
   * @returns el pedido persistido tras la actualización condicional.
   */
  update(order: Order): Promise<Order>;
}