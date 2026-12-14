import { Order, OrderPage, OrderPageQuery } from './order.model';

/**
 * Token de inyección del puerto de lectura.
 * La capa de aplicación resuelve el repositorio por este token, de modo que
 * las pruebas pueden sustituirlo por un doble en memoria sin tocar DynamoDB.
 */
export const ORDER_READ_REPOSITORY = 'ORDER_READ_REPOSITORY' as const;

/**
 * Puerto de consulta de pedidos.
 *
 * Contrato esperado de la implementación:
 * - findById devuelve null cuando el identificador no existe; el caso de uso
 *   decide si esa ausencia se traduce a OrderNotFoundError.
 * - findPage consulta mediante el GSI entityType-createdAt-index con
 *   entityType igual a ORDER, ordenado por createdAt, y respeta el límite
 *   recibido sin aplicar valores por defecto propios.
 * - El cursor recibido es el LastEvaluatedKey codificado en base64url; un
 *   cursor corrupto o manipulado debe rechazarse como entrada inválida.
 * - nextCursor solo se incluye cuando existe LastEvaluatedKey en la respuesta.
 * - Los elementos devueltos son modelos de dominio, nunca items crudos del SDK.
 */
export interface OrderReadRepository {
  /** Busca un pedido por su clave de partición. */
  findById(orderId: string): Promise<Order | null>;

  /** Devuelve una página de pedidos ordenados por fecha de creación. */
  findPage(query: OrderPageQuery): Promise<OrderPage>;
}