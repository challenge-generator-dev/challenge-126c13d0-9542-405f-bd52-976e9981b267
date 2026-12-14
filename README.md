# Implementación de CRUD de ordenes en DynamoDB

El sistema debe permitir la gestión de órdenes a través de una interfaz de usuario construida en React. Las órdenes se persistirán en una base de datos DynamoDB. El objetivo es implementar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para las órdenes y versionar la infraestructura utilizando Terraform.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 15 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y persistencia de órdenes

**Objetivo:** Configurar el entorno de desarrollo y permitir la creación y persistencia de órdenes en DynamoDB.

**Tiempo estimado:** 5 horas

**Instrucciones:**

- Configura el entorno de desarrollo con React y DynamoDB.
- Implementa la funcionalidad para crear y persistir una orden en DynamoDB.
- Verifica que la orden creada se almacene correctamente en la base de datos.

**Entregable:** Entorno de desarrollo configurado y funcionalidad de creación de órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para versionar la infraestructura.
- Recuerda manejar los errores de persistencia de manera adecuada.

</details>

### Fase 2: Lectura y actualización de órdenes

**Objetivo:** Implementar la funcionalidad para leer y actualizar órdenes en DynamoDB.

**Tiempo estimado:** 5 horas

**Instrucciones:**

- Implementa la funcionalidad para leer una orden específica de DynamoDB.
- Agrega la funcionalidad para actualizar una orden existente en DynamoDB.
- Verifica que las operaciones de lectura y actualización funcionen correctamente.

**Entregable:** Funcionalidad para leer y actualizar órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los métodos adecuados de DynamoDB para leer y actualizar datos.
- Asegúrate de que las actualizaciones sean atómicas y consistentes.

</details>

### Fase 3: Eliminación de órdenes y versionado de infraestructura

**Objetivo:** Implementar la funcionalidad para eliminar órdenes y versionar la infraestructura utilizando Terraform.

**Tiempo estimado:** 5 horas

**Instrucciones:**

- Implementa la eliminación mediante las piezas de api y client; no asignes piezas a los componentes support infra o infra-local.
- Mantén la tabla de DynamoDB y la versión requerida de Terraform en la configuración de infraestructura de apoyo.
- Verifica el constraint c1 mediante sus tokens requeridos y valida la eliminación con los casos de aceptación de las piezas.

**Entregable:** Eliminación de órdenes implementada y probada en los componentes de práctica, acompañada de infraestructura Terraform versionada y verificada estáticamente como apoyo.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para versionar y reproducir tu infraestructura.
- Considera los trade-offs entre simplicidad y robustez en tu implementación.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se aplican en este contexto?
- **paraQueSirve**: ¿Para qué sirve versionar la infraestructura con Terraform en este proyecto?
- **comoSeUsa**: ¿Cómo se utilizan los métodos de DynamoDB para leer y actualizar datos?
- **queDecisionesImplica**: ¿Qué decisiones implica el trade-off entre simplicidad y robustez en la implementación de la eliminación de órdenes?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo con React y DynamoDB.
- Implementación de la funcionalidad para crear y persistir órdenes en DynamoDB.
- Implementación de la funcionalidad para leer y actualizar órdenes en DynamoDB.
- Implementación de la funcionalidad para eliminar órdenes en DynamoDB.
- Versionado correcto de la infraestructura utilizando Terraform.
- Justificación del trade-off entre simplicidad y robustez en la implementación de la eliminación de órdenes.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
