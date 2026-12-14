import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  ORDER_STATUSES,
  Order,
  OrderItem,
  OrderPage,
  OrderStatus,
} from '../../domain/order.model';

/** Cantidad de órdenes devueltas cuando el cliente no indica un límite. */
export const DEFAULT_ORDERS_PAGE_LIMIT = 20;

/** Límite superior aceptado por el borde HTTP para una página de órdenes. */
export const MAX_ORDERS_PAGE_LIMIT = 50;

/**
 * Línea de pedido recibida por HTTP.
 *
 * Los importes se expresan en centavos enteros para que el dominio calcule
 * el total sin recurrir a aritmética de punto flotante.
 */
export class OrderItemDto implements OrderItem {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsInt()
  @Min(0)
  unitPriceCents: number;
}

/** Cuerpo aceptado por POST /orders. */
export class CreateOrderDto implements CreateOrderInputContract {
  @IsString()
  @IsNotEmpty()
  customerName: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}

/** Cuerpo aceptado por PUT /orders/{orderId}. */
export class UpdateOrderDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  customerName?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items?: OrderItemDto[];

  @IsOptional()
  @IsIn(ORDER_STATUSES)
  status?: OrderStatus;

  @IsInt()
  version: number;
}

/**
 * Parámetros de consulta de GET /orders.
 * class-transformer convierte limit desde su representación en query string.
 */
export class ListOrdersQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_ORDERS_PAGE_LIMIT)
  limit?: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  cursor?: string;
}

/** Contrato estructural local para evitar duplicar la forma de creación. */
interface CreateOrderInputContract {
  customerName: string;
  items: OrderItem[];
}

/** Representación HTTP de una orden; coincide con el contrato público. */
export type OrderResponseDto = Order;

/** Representación HTTP de una página de órdenes. */
export type OrderPageResponseDto = OrderPage;