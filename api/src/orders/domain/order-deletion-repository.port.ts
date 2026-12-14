/**
 * Token de inyección del puerto de eliminación.
 * El caso de uso de borrado depende de este token y el módulo de orders
 * enlaza la implementación concreta según el entorno de ejecución.
 */
export const ORDER_DELETION_REPOSITORY = 'ORDER_DELETION_REPOSITORY' as const;

/**
 * Puerto para eliminar pedidos.
 *
 * Contrato esperado de la implementación:
 * - Ejecutar un borrado condicional que exija la existencia del pedido, de
 *   modo que eliminar dos veces no se confunda con un borrado exitoso.
 * - Traducir ConditionalCheckFailedException a OrderNotFoundError sin exponer
 *   mensajes internos del SDK ni nombres de tabla.
 * - Propagar timeouts y fallos del SDK como errores de aplicación.
 * - No devolver el elemento eliminado: la operación HTTP responde 204 sin
 *   cuerpo y el caso de uso solo necesita saber si el borrado se aplicó.
 *
 * Las reglas sobre qué estados admiten eliminación pertenecen al caso de uso;
 * este puerto se limita a la operación de persistencia condicional.
 */
export interface OrderDeletionRepository {
  /**
   * Elimina el pedido identificado por su clave de partición.
   *
   * @param orderId identificador del pedido a eliminar.
   * @throws OrderNotFoundError si el pedido no existe.
   */
  delete(orderId: string): Promise<void>;
}