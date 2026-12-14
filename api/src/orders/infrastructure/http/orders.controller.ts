import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { OrderCreator } from '../../application/order-creator.service';
import { OrderDeleter } from '../../application/order-deleter.service';
import { OrderReader } from '../../application/order-reader.service';
import { OrderUpdater } from '../../application/order-updater.service';
import { Order, OrderPage } from '../../domain/order.model';
import {
  CreateOrderDto,
  DEFAULT_ORDERS_PAGE_LIMIT,
  ListOrdersQueryDto,
  UpdateOrderDto,
} from './orders.dto';

/**
 * Validación local del borde HTTP.
 *
 * Se declara también en el controlador para que el contrato siga siendo
 * seguro aunque la aplicación consumidora no configure una ValidationPipe
 * global. whitelist y forbidNonWhitelisted impiden que el cliente envíe
 * campos fuera del contrato, como un totalCents calculado por su cuenta.
 */
const ORDERS_HTTP_VALIDATION = new ValidationPipe({
  transform: true,
  whitelist: true,
  forbidNonWhitelisted: true,
});

@Controller('orders')
@UsePipes(ORDERS_HTTP_VALIDATION)
export class OrdersController {
  constructor(
    private readonly orderCreator: OrderCreator,
    private readonly orderReader: OrderReader,
    private readonly orderUpdater: OrderUpdater,
    private readonly orderDeleter: OrderDeleter,
  ) {}

  /** Crea una orden pendiente y responde 201 con la representación persistida. */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createOrder(@Body() body: CreateOrderDto): Promise<Order> {
    return this.orderCreator.create(body);
  }

  /** Lista órdenes con paginación por cursor opaco. */
  @Get()
  async listOrders(@Query() query: ListOrdersQueryDto): Promise<OrderPage> {
    return this.orderReader.list({
      limit: query.limit ?? DEFAULT_ORDERS_PAGE_LIMIT,
      cursor: query.cursor,
    });
  }

  /** Recupera una orden por su identificador público. */
  @Get(':orderId')
  async getOrder(@Param('orderId') orderId: string): Promise<Order> {
    return this.orderReader.getById(orderId);
  }

  /** Aplica cambios parciales usando la versión leída por el cliente. */
  @Put(':orderId')
  async updateOrder(
    @Param('orderId') orderId: string,
    @Body() body: UpdateOrderDto,
  ): Promise<Order> {
    return this.orderUpdater.update(orderId, body);
  }

  /** Elimina una orden y responde 204 sin cuerpo. */
  @Delete(':orderId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteOrder(@Param('orderId') orderId: string): Promise<void> {
    await this.orderDeleter.delete(orderId);
  }
}