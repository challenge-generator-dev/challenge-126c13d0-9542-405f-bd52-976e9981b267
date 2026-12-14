# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | Persistir ordenes en DynamoDB desde la interfaz |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / NestJS 11 |
| Patron arquitectonico | Arquitectura hexagonal por módulo orders: modelos y puertos en domain, casos de uso en application, y adaptadores HTTP y DynamoDB en infrastructure, con inversión de dependencias mediante tokens de NestJS. |
| Tiempo estimado | 15 horas |

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB |
| `client` | `client/` | chapter, support | client | React | React |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders?limit={limit}&cursor={cursor}`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`
- `client` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders?limit={limit}&cursor={cursor}`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @nestjs/cli 12.0.15
- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- @types/supertest 7.2.1
- class-transformer 0.5.1
- class-validator 0.15.1
- eslint 10.17.0
- express 5.3.0
- reflect-metadata 0.2.2
- rxjs 7.8.2
- ts-node 10.9.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y persistencia de órdenes**: Entorno de desarrollo configurado y funcionalidad de creación de órdenes en DynamoDB.
- **Fase 2 — Lectura y actualización de órdenes**: Funcionalidad para leer y actualizar órdenes en DynamoDB.
- **Fase 3 — Eliminación de órdenes y versionado de infraestructura**: Eliminación de órdenes implementada y probada en los componentes de práctica, acompañada de infraestructura Terraform versionada y verificada estáticamente como apoyo.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/orders/application/order-creator.service.ts` — La pieza p1 (Validación y orquestación de la creación de órdenes, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/application/order-reader.service.ts` — La pieza p4 (Consultas de órdenes y tratamiento de ausencia de resultados, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/application/order-updater.service.ts` — La pieza p5 (Reglas de actualización, transiciones de estado y concurrencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/persistence/dynamo-order-repository.ts` — La pieza p6 (Consultas, paginación y actualizaciones condicionales en DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/application/order-deleter.service.ts` — La pieza p8 (Caso de uso de eliminación y propagación de errores, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/CreateOrderForm.tsx` — La pieza p3 (Formularios React, validación de envío y comunicación con la API, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/OrdersPanel.tsx` — La pieza p7 (Listado, detalle y edición de órdenes con React, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/DeleteOrderButton.tsx` — La pieza p10 (Confirmación de acciones destructivas y actualización de la interfaz React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y persistencia de órdenes | Validación y orquestación de la creación de órdenes | `api/src/orders/application/order-creator.service.ts:OrderCreator` | El entorno permite ejecutar la interfaz y la API con la configuración de DynamoDB.; Una orden válida enviada desde la interfaz se persiste una sola vez y devuelve su identificador.; Las entradas inválidas, las órdenes duplicadas y los fallos de DynamoDB se informan sin confirmar la creación. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y persistencia de órdenes | Persistencia condicional en DynamoDB y mapeo de errores | — | El entorno permite ejecutar la interfaz y la API con la configuración de DynamoDB.; Una orden válida enviada desde la interfaz se persiste una sola vez y devuelve su identificador.; Las entradas inválidas, las órdenes duplicadas y los fallos de DynamoDB se informan sin confirmar la creación. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y persistencia de órdenes | Formularios React, validación de envío y comunicación con la API | `client/src/features/orders/CreateOrderForm.tsx:CreateOrderForm` | El entorno permite ejecutar la interfaz y la API con la configuración de DynamoDB.; Una orden válida enviada desde la interfaz se persiste una sola vez y devuelve su identificador.; Las entradas inválidas, las órdenes duplicadas y los fallos de DynamoDB se informan sin confirmar la creación. | — | — |
| f2 — Lectura y actualización de órdenes | Consultas de órdenes y tratamiento de ausencia de resultados | `api/src/orders/application/order-reader.service.ts:OrderReader` | La interfaz lista órdenes y muestra el detalle de una orden existente.; Una actualización válida persiste los cambios y devuelve la orden actualizada.; Las órdenes inexistentes, las transiciones inválidas y los conflictos de concurrencia producen errores distinguibles.; El listado vacío y los fallos de persistencia tienen representaciones explícitas en la interfaz. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Reglas de actualización, transiciones de estado y concurrencia | `api/src/orders/application/order-updater.service.ts:OrderUpdater` | La interfaz lista órdenes y muestra el detalle de una orden existente.; Una actualización válida persiste los cambios y devuelve la orden actualizada.; Las órdenes inexistentes, las transiciones inválidas y los conflictos de concurrencia producen errores distinguibles.; El listado vacío y los fallos de persistencia tienen representaciones explícitas en la interfaz. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Consultas, paginación y actualizaciones condicionales en DynamoDB | `api/src/orders/infrastructure/persistence/dynamo-order-repository.ts:DynamoOrderRepository` | La interfaz lista órdenes y muestra el detalle de una orden existente.; Una actualización válida persiste los cambios y devuelve la orden actualizada.; Las órdenes inexistentes, las transiciones inválidas y los conflictos de concurrencia producen errores distinguibles.; El listado vacío y los fallos de persistencia tienen representaciones explícitas en la interfaz. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Listado, detalle y edición de órdenes con React | `client/src/features/orders/OrdersPanel.tsx:OrdersPanel` | La interfaz lista órdenes y muestra el detalle de una orden existente.; Una actualización válida persiste los cambios y devuelve la orden actualizada.; Las órdenes inexistentes, las transiciones inválidas y los conflictos de concurrencia producen errores distinguibles.; El listado vacío y los fallos de persistencia tienen representaciones explícitas en la interfaz. | — | — |
| f3 — Eliminación de órdenes y versionado de infraestructura | Caso de uso de eliminación y propagación de errores | `api/src/orders/application/order-deleter.service.ts:OrderDeleter` | La interfaz elimina una orden tras la confirmación y deja de mostrarla.; Cancelar la confirmación no invoca la API ni modifica la vista.; Una orden inexistente o un fallo de DynamoDB no produce un falso éxito.; La configuración Terraform de apoyo declara la tabla de órdenes y una versión requerida de Terraform. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y versionado de infraestructura | Eliminación condicional en DynamoDB y mapeo de errores | — | La interfaz elimina una orden tras la confirmación y deja de mostrarla.; Cancelar la confirmación no invoca la API ni modifica la vista.; Una orden inexistente o un fallo de DynamoDB no produce un falso éxito.; La configuración Terraform de apoyo declara la tabla de órdenes y una versión requerida de Terraform. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y versionado de infraestructura | Confirmación de acciones destructivas y actualización de la interfaz React | `client/src/features/orders/DeleteOrderButton.tsx:DeleteOrderButton` | La interfaz elimina una orden tras la confirmación y deja de mostrarla.; Cancelar la confirmación no invoca la API ni modifica la vista.; Una orden inexistente o un fallo de DynamoDB no produce un falso éxito.; La configuración Terraform de apoyo declara la tabla de órdenes y una versión requerida de Terraform. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (1)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `api/src/acceptance/f1.test.ts` — `OrderWriterPort.put`
      Se invoca `put` sobre `OrderWriterPort`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (55)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/orders/domain/order.model.ts`
- `api/src/orders/domain/order.errors.ts`
- `api/src/orders/domain/order-writer.port.ts`
- `api/src/orders/domain/order-read-repository.port.ts`
- `api/src/orders/domain/order-update-repository.port.ts`
- `api/src/orders/domain/order-deletion-repository.port.ts`
- `api/src/orders/application/order-creator.service.ts`
- `api/src/orders/infrastructure/persistence/dynamo-order-writer.ts`
- `api/src/orders/application/order-reader.service.ts`
- `api/src/orders/application/order-updater.service.ts`
- `api/src/orders/infrastructure/persistence/dynamo-order-repository.ts`
- `api/src/orders/application/order-deleter.service.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/orders/infrastructure/config/order-table.config.ts`
- `api/src/orders/infrastructure/persistence/dynamo.providers.ts`
- `api/src/orders/infrastructure/persistence/dynamo-order-deleter.ts`
- `api/src/orders/infrastructure/http/orders.dto.ts`
- `api/src/orders/infrastructure/http/orders.controller.ts`
- `api/src/orders/infrastructure/http/order-exception.filter.ts`
- `api/src/orders/orders.module.ts`
- `api/src/app.module.ts`
- `api/src/main.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/models/order.ts`
- `client/src/services/orders-api.ts`
- `client/src/features/orders/CreateOrderForm.tsx`
- `client/src/features/orders/OrdersPanel.tsx`
- `client/src/features/orders/DeleteOrderButton.tsx`
- `client/src/app/App.tsx`
- `client/src/styles.css`
- `client/src/features/orders/orders-components.test.tsx`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/modules/orders-table/main.tf`
- `infra/modules/orders-table/variables.tf`
- `infra/modules/orders-table/iam.tf`
- `infra/modules/orders-table/outputs.tf`
- `infra/variables.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/terraform.tfvars.example`
- `infra/README.md`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src` (presente)
- `api/src/orders/domain` (presente)
- `api/src/orders/application` (presente)
- `api/src/orders/infrastructure/config` (presente)
- `api/src/orders/infrastructure/persistence` (presente)
- `api/src/orders/infrastructure/http` (presente)
- `client` (presente)
- `client/src` (presente)
- `client/src/app` (presente)
- `client/src/models` (presente)
- `client/src/services` (presente)
- `client/src/features/orders` (presente)
- `infra` (presente)
- `infra/modules/orders-table` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal por módulo orders: modelos y puertos en domain, casos de uso en application, y adaptadores HTTP y DynamoDB en infrastructure, con inversión de dependencias mediante tokens de NestJS.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e c1-1)
- Mision: Gestionar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
