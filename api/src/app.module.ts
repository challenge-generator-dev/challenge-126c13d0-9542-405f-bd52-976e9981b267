import { Module } from '@nestjs/common';

import { OrdersModule } from './orders/orders.module';

/**
 * Módulo raíz de la API.
 *
 * La composición se mantiene deliberadamente pequeña: cada capacidad de
 * negocio vive en su propio módulo y este archivo únicamente ensambla los
 * límites de la aplicación. Así, las pruebas de integración pueden importar
 * OrdersModule de forma aislada y los adaptadores de infraestructura no se
 * filtran hacia otros módulos.
 *
 * El contrato HTTP conserva las rutas públicas sin un prefijo global; el
 * módulo orders es el responsable de publicar sus endpoints bajo /orders.
 */
@Module({
  imports: [OrdersModule],
})
export class AppModule {}