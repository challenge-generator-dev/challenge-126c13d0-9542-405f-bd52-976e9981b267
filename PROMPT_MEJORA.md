# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/orders/application/order-creator.service.ts` — La pieza p1 (Validación y orquestación de la creación de órdenes, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/application/order-reader.service.ts` — La pieza p4 (Consultas de órdenes y tratamiento de ausencia de resultados, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/application/order-updater.service.ts` — La pieza p5 (Reglas de actualización, transiciones de estado y concurrencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/persistence/dynamo-order-repository.ts` — La pieza p6 (Consultas, paginación y actualizaciones condicionales en DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/application/order-deleter.service.ts` — La pieza p8 (Caso de uso de eliminación y propagación de errores, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/CreateOrderForm.tsx` — La pieza p3 (Formularios React, validación de envío y comunicación con la API, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/OrdersPanel.tsx` — La pieza p7 (Listado, detalle y edición de órdenes con React, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/DeleteOrderButton.tsx` — La pieza p10 (Confirmación de acciones destructivas y actualización de la interfaz React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `api/src/acceptance/f1.test.ts` — `OrderWriterPort.put`: Se invoca `put` sobre `OrderWriterPort`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e c1-1)

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de ordenes en DynamoDB
- Tiempo estimado: 15 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y persistencia de órdenes — objetivo: Configurar el entorno de desarrollo y permitir la creación y persistencia de órdenes en DynamoDB. — entregable (NO resolver): Entorno de desarrollo configurado y funcionalidad de creación de órdenes en DynamoDB.
- Fase 2: Lectura y actualización de órdenes — objetivo: Implementar la funcionalidad para leer y actualizar órdenes en DynamoDB. — entregable (NO resolver): Funcionalidad para leer y actualizar órdenes en DynamoDB.
- Fase 3: Eliminación de órdenes y versionado de infraestructura — objetivo: Implementar la funcionalidad para eliminar órdenes y versionar la infraestructura utilizando Terraform. — entregable (NO resolver): Eliminación de órdenes implementada y probada en los componentes de práctica, acompañada de infraestructura Terraform versionada y verificada estáticamente como apoyo.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@nestjs/cli": "12.0.15",
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "@types/supertest": "7.2.1",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "eslint": "10.17.0",
    "express": "5.3.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2",
    "ts-node": "10.9.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/orders/domain/order.model.ts ===
/**
 * Modelo de dominio del pedido.
 *
 * Concentra los tipos compartidos por los puertos, los casos de uso y los
 * adaptadores, además de las reglas puras de cálculo y de transición de
 * estado. No depende de NestJS ni del SDK de DynamoDB: la capa de dominio no
 * conoce detalles de transporte ni de persistencia.
 */

/** Estados permitidos para un pedido. */
export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

/** Línea de pedido con importes expresados siempre en centavos enteros. */
export interface OrderItem {
  productId: string;
  quantity: number;
  unitPriceCents: number;
}

/** Pedido persistido. Las fechas viajan como cadenas ISO-8601. */
export interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  totalCents: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

/** Datos aceptados para crear un pedido; el total lo calcula el servidor. */
export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

/**
 * Datos aceptados para actualizar un pedido.
 * `version` es la versión que el cliente leyó previamente y habilita el
 * control de concurrencia optimista del repositorio de actualización.
 */
export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: OrderStatus;
  version: number;
}

/** Parámetros de una consulta paginada de pedidos. */
export interface OrderPageQuery {
  /** Cantidad máxima de elementos; el borde HTTP limita el rango de 1 a 50. */
  limit: number;
  /** Cursor opaco entregado por una página anterior. */
  cursor?: string;
}

/** Página de pedidos; `nextCursor` se omite cuando no quedan más páginas. */
export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

/** Transiciones válidas de estado. CANCELLED es terminal. */
const ORDER_STATUS_TRANSITIONS: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['CANCELLED'],
  CANCELLED: [],
};

/** Type guard para validar valores externos antes de tratarlos como estado. */
export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === 'string' && (ORDER_STATUSES as readonly string[]).includes(value);
}

/** Indica si el estado no admite ninguna transición posterior. */
export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return ORDER_STATUS_TRANSITIONS[status].length === 0;
}

/**
 * Regla pura de transición: PENDING puede confirmarse o cancelarse,
 * CONFIRMED solo puede cancelarse y CANCELLED no admite cambios.
 */
export function canTransitionOrderStatus(from: OrderStatus, to: OrderStatus): boolean {
  return ORDER_STATUS_TRANSITIONS[from].includes(to);
}

/**
 * Calcula el total del pedido sumando quantity por unitPriceCents.
 * Trabaja solo con enteros para evitar errores de redondeo de punto flotante.
 */
export function calculateTotalCents(items: readonly OrderItem[]): number {
  return items.reduce((total, item) => total + item.quantity * item.unitPriceCents, 0);
}

/** Crea una copia normalizada de la línea con sus campos en el orden del contrato. */
export function toOrderItem(item: OrderItem): OrderItem {
  return {
    productId: item.productId,
    quantity: item.quantity,
    unitPriceCents: item.unitPriceCents,
  };
}

// === ARCHIVO: api/src/orders/domain/order.errors.ts ===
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

// === ARCHIVO: api/src/orders/domain/order-writer.port.ts ===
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

// === ARCHIVO: api/src/orders/domain/order-read-repository.port.ts ===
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

// === ARCHIVO: api/src/orders/domain/order-update-repository.port.ts ===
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

// === ARCHIVO: api/src/orders/domain/order-deletion-repository.port.ts ===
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

// === ARCHIVO: api/src/orders/application/order-creator.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { OrderValidationError, OrderValidationIssue } from '../domain/order.errors';
import {
  CreateOrderInput,
  Order,
  OrderItem,
  calculateTotalCents,
  toOrderItem,
} from '../domain/order.model';
import { OrderWriterPort } from '../domain/order-writer.port';

export const ORDER_WRITER_PORT_TOKEN = 'OrderWriterPort';

export type OrderCreatorWriter = OrderWriterPort & {
  put?: (order: Order) => Promise<void>;
};

@Injectable()
export class OrderCreator {
  constructor(
    @Inject(ORDER_WRITER_PORT_TOKEN)
    private readonly writer: OrderCreatorWriter,
  ) {}

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  private validate(input: CreateOrderInput): OrderValidationIssue[] {
    throw new Error('TODO(reto): validate');
  }

  private validateItem(
    item: OrderItem,
    index: number,
    issues: OrderValidationIssue[],
  ): void {
    throw new Error('TODO(reto): validateItem');
  }
}

export { OrderValidationError as ValidationError };

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamo-order-writer.ts ===
import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  ConditionalCheckFailedException,
  DynamoDBClient,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

import { OrderTableConfig } from '../config/order-table.config';
import { Order } from '../../domain/order.model';
import { OrderWriterPort } from '../../domain/order-writer.port';
import {
  DYNAMO_DOCUMENT_CLIENT_TOKEN as DYNAMO_CLIENT_INJECTION_TOKEN,
} from './dynamo.providers';

export const DYNAMO_DOCUMENT_CLIENT_TOKEN = 'DynamoDocumentClient';
export const ORDER_TABLE_CONFIG_TOKEN = 'OrderTableConfig';

export class OrderAlreadyExistsError extends Error {
  readonly code = 'ORDER_ALREADY_EXISTS';

  constructor(
    readonly orderId: string,
    options?: ErrorOptions,
  ) {
    super('Order ' + orderId + ' already exists', options);
    this.name = 'OrderAlreadyExistsError';
  }
}

export class PersistenceError extends Error {
  readonly code = 'PERSISTENCE_ERROR';

  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'PersistenceError';
  }
}

export interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

export interface OrderTableSettings {
  tableName?: string;
  ordersTableName?: string;
  table?: string;
  name?: string;
  region?: string;
  endpoint?: string;
}

@Injectable()
export class DynamoOrderWriter implements OrderWriterPort {
  private readonly client?: DynamoCommandSender;
  private readonly tableConfig?: OrderTableConfig | OrderTableSettings;
  private fallbackClient?: DynamoCommandSender;

  constructor(
    @Optional()
    @Inject(DYNAMO_DOCUMENT_CLIENT_TOKEN)
    first?: DynamoDBDocumentClient | DynamoCommandSender | OrderTableConfig | OrderTableSettings,
    @Optional()
    @Inject(ORDER_TABLE_CONFIG_TOKEN)
    second?: DynamoDBDocumentClient | DynamoCommandSender | OrderTableConfig | OrderTableSettings,
  ) {
    const firstSender = this.extractSender(first);

    if (firstSender) {
      this.client = firstSender;
      this.tableConfig = this.asTableConfig(second);
      return;
    }

    this.client = this.extractSender(second);
    this.tableConfig = this.asTableConfig(first);
  }

  async create(order: Order): Promise<void> {
    await this.put(order);
  }

  async put(order: Order): Promise<void> {
    const command = this.buildPutCommand(order);

    try {
      await this.getSender().send(command);
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderAlreadyExistsError(order.orderId, { cause: error });
      }

      throw new PersistenceError('Failed to persist order ' + order.orderId, {
        cause: error,
      });
    }
  }

  private buildPutCommand(order: Order): PutCommand {
    return new PutCommand({
      TableName: this.resolveTableName(),
      Item: {
        ...order,
        entityType: 'ORDER',
      },
      ConditionExpression: 'attribute_not_exists(orderId)',
    });
  }

  private getSender(): DynamoCommandSender {
    if (this.client) {
      return this.client;
    }

    if (!this.fallbackClient) {
      this.fallbackClient = this.createFallbackSender();
    }

    return this.fallbackClient;
  }

  private createFallbackSender(): DynamoCommandSender {
    const region =
      process.env.AWS_REGION ?? process.env.AWS_DEFAULT_REGION ?? 'us-east-1';
    const endpoint =
      process.env.DYNAMODB_ENDPOINT ??
      process.env.AWS_ENDPOINT_URL_DYNAMODB ??
      process.env.AWS_ENDPOINT_URL;

    const baseClient = endpoint
      ? new DynamoDBClient({ region, endpoint })
      : new DynamoDBClient({ region });

    return DynamoDBDocumentClient.from(baseClient) as unknown as DynamoCommandSender;
  }

  private extractSender(candidate: unknown): DynamoCommandSender | undefined {
    if (!this.isRecord(candidate)) {
      return undefined;
    }

    if (typeof candidate.send === 'function') {
      return candidate as unknown as DynamoCommandSender;
    }

    for (const key of ['client', 'documentClient', 'instance']) {
      const nested = candidate[key];
      if (this.isRecord(nested) && typeof nested.send === 'function') {
        return nested as unknown as DynamoCommandSender;
      }
    }

    return undefined;
  }

  private asTableConfig(
    value: unknown,
  ): OrderTableConfig | OrderTableSettings | undefined {
    if (typeof value === 'string' && value.trim().length > 0) {
      return { tableName: value };
    }

    if (this.isRecord(value)) {
      return value as OrderTableConfig | OrderTableSettings;
    }

    return undefined;
  }

  private resolveTableName(): string {
    const fallback =
      process.env.ORDERS_TABLE_NAME ??
      process.env.ORDER_TABLE_NAME ??
      process.env.DYNAMODB_TABLE_NAME ??
      'orders';

    const raw: unknown = this.tableConfig;

    if (typeof raw === 'string' && raw.trim().length > 0) {
      return raw;
    }

    if (!this.isRecord(raw)) {
      return fallback;
    }

    for (const key of ['tableName', 'ordersTableName', 'table', 'name']) {
      const value = raw[key];

      if (typeof value === 'string' && value.trim().length > 0) {
        return value;
      }

      if (
        this.isRecord(value) &&
        typeof value.name === 'string' &&
        value.name.trim().length > 0
      ) {
        return value.name;
      }
    }

    return fallback;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (error instanceof ConditionalCheckFailedException) {
    return true;
  }

  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as Record<string, unknown>;
  const name = typeof candidate.name === 'string' ? candidate.name : '';
  const code = typeof candidate.code === 'string' ? candidate.code : '';
  const type = typeof candidate.__type === 'string' ? candidate.__type : '';

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    type.includes('ConditionalCheckFailedException')
  );
}

// === ARCHIVO: api/src/orders/application/order-reader.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable } from '@nestjs/common';

import { OrderNotFoundError, OrderValidationError } from '../domain/order.errors';
import { Order, OrderPage, OrderPageQuery } from '../domain/order.model';
import { OrderReadRepository } from '../domain/order-read-repository.port';

export const ORDER_READ_REPOSITORY_TOKEN = 'OrderReadRepository';

const DEFAULT_PAGE_LIMIT = 20;

export type OrderReaderRepository = OrderReadRepository & {
  create?: (order: Order) => Promise<void>;
  update?: (order: Order) => Promise<Order>;
  delete?: (orderId: string) => Promise<void>;
};

@Injectable()
export class OrderReader {
  constructor(
    @Inject(ORDER_READ_REPOSITORY_TOKEN)
    private readonly repository: OrderReaderRepository,
  ) {}

  async getById(id: string): Promise<Order> {
    throw new Error('TODO(reto): getById');
  }

  async list(
    cursorOrLimitOrQuery?: string | number | OrderPageQuery,
    cursorOrLimit?: string | number,
  ): Promise<OrderPage> {
    throw new Error('TODO(reto): list');
  }

  private normalizePageQuery(
    cursorOrLimitOrQuery?: string | number | OrderPageQuery,
    cursorOrLimit?: string | number,
  ): OrderPageQuery {
    throw new Error('TODO(reto): normalizePageQuery');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }
}

// === ARCHIVO: api/src/orders/application/order-updater.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';

import {
  InvalidOrderStateError,
  OrderDomainError,
  OrderNotFoundError,
  OrderValidationError,
  OrderValidationIssue,
  OrderVersionConflictError,
} from '../domain/order.errors';
import {
  Order,
  OrderItem,
  UpdateOrderInput,
  calculateTotalCents,
  canTransitionOrderStatus,
  isOrderStatus,
  toOrderItem,
} from '../domain/order.model';
import { OrderReadRepository } from '../domain/order-read-repository.port';
import { OrderUpdateRepository } from '../domain/order-update-repository.port';

export const ORDER_UPDATE_REPOSITORY_TOKEN = 'OrderUpdateRepository';
export const ORDER_UPDATER_READ_REPOSITORY_TOKEN = 'OrderReadRepository';

interface OrderReaderLike {
  getById(orderId: string): Promise<Order>;
}

interface OrderLookupLike {
  findById(orderId: string): Promise<Order | null>;
}

export type OrderUpdaterRepository = OrderUpdateRepository &
  Partial<OrderReadRepository> & {
    create?: (order: Order) => Promise<void>;
    delete?: (orderId: string) => Promise<void>;
    getById?: (orderId: string) => Promise<Order | null>;
    getOrderById?: (orderId: string) => Promise<Order | null>;
  };

@Injectable()
export class OrderUpdater {
  constructor(
    @Inject(ORDER_UPDATE_REPOSITORY_TOKEN)
    private readonly repository: OrderUpdaterRepository,
    @Optional()
    @Inject(ORDER_UPDATER_READ_REPOSITORY_TOKEN)
    private readonly readSource?: OrderReadRepository | OrderReaderLike | OrderLookupLike,
  ) {}

  async update(
    id: string,
    input: UpdateOrderInput,
    version?: number,
  ): Promise<Order> {
    throw new Error('TODO(reto): update');
  }

  private validateItems(items: OrderItem[]): OrderValidationIssue[] {
    throw new Error('TODO(reto): validateItems');
  }

  private async loadCurrent(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): loadCurrent');
  }

  private hasFindById(
    source: OrderReadRepository | OrderReaderLike | OrderLookupLike,
  ): source is OrderReadRepository | OrderLookupLike {
    throw new Error('TODO(reto): hasFindById');
  }

  private hasGetById(
    source: OrderReadRepository | OrderReaderLike | OrderLookupLike,
  ): source is OrderReaderLike {
    throw new Error('TODO(reto): hasGetById');
  }

  private rethrowRepositoryError(
    error: unknown,
    orderId: string,
    expectedVersion: number,
  ): never {
    throw new Error('TODO(reto): rethrowRepositoryError');
  }

  private isNotFoundError(error: unknown): boolean {
    throw new Error('TODO(reto): isNotFoundError');
  }

  private isVersionConflictError(error: unknown): boolean {
    throw new Error('TODO(reto): isVersionConflictError');
  }

  private errorProperty(error: unknown, property: string): string | undefined {
    throw new Error('TODO(reto): errorProperty');
  }

  private normalizeId(id: string): string {
    throw new Error('TODO(reto): normalizeId');
  }
}

export {
  InvalidOrderStateError as InvalidOrderTransitionError,
  OrderVersionConflictError as OrderConflictError,
};

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamo-order-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { GetCommand, QueryCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import {
  Order,
  OrderItem,
  OrderPage,
  OrderPageQuery,
  OrderStatus,
  calculateTotalCents,
  toOrderItem,
} from '../../domain/order.model';
import {
  OrderDomainError,
  OrderValidationError,
  OrderVersionConflictError,
} from '../../domain/order.errors';
import { OrderReadRepository } from '../../domain/order-read-repository.port';
import { OrderUpdateRepository } from '../../domain/order-update-repository.port';
import {
  ORDER_TABLE_CONFIG_TOKEN,
  OrderTableConfig,
} from '../config/order-table.config';
import {
  DYNAMO_DOCUMENT_CLIENT_TOKEN,
  DynamoDocumentClient,
} from './dynamo.providers';
import { DynamoCommandSender, PersistenceError } from './dynamo-order-writer';

const DEFAULT_TABLE_NAME = 'orders';
const DEFAULT_INDEX_NAME = 'entityType-createdAt-index';
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;
const ORDER_ENTITY_TYPE = 'ORDER';

/**
 * Adaptador de lectura y actualización de órdenes sobre DynamoDB.
 *
 * Los casos de uso dependen únicamente de los puertos de dominio; esta clase
 * concentra la construcción de comandos, el mapeo de items y la traducción de
 * errores del SDK a errores conocidos por la aplicación.
 */
@Injectable()
export class DynamoOrderRepository implements OrderReadRepository, OrderUpdateRepository {
  private readonly sender?: DynamoCommandSender;
  private readonly tableConfig?: OrderTableConfig;

  constructor(
    @Optional()
    @Inject(DYNAMO_DOCUMENT_CLIENT_TOKEN)
    first?: DynamoDocumentClient | DynamoCommandSender | OrderTableConfig,
    @Optional()
    @Inject(ORDER_TABLE_CONFIG_TOKEN)
    second?: DynamoDocumentClient | DynamoCommandSender | OrderTableConfig,
  ) {
    this.sender = this.extractSender(first) ?? this.extractSender(second);
    this.tableConfig = this.extractTableConfig(first) ?? this.extractTableConfig(second);
  }

  async getById(id: string): Promise<Order | null> {
    throw new Error('TODO(reto): getById');
  }

  async findById(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async list(cursor?: string): Promise<OrderPage>;
  async list(query: OrderPageQuery): Promise<OrderPage>;
  async list(limit: number, cursor?: string): Promise<OrderPage>;
  async list(cursor: string | undefined, limit: number): Promise<OrderPage>;
  async list(
    cursorOrLimitOrQuery?: string | number | OrderPageQuery,
    limitOrCursor?: string | number,
  ): Promise<OrderPage> {
    throw new Error('TODO(reto): list');
  }

  async findPage(query: OrderPageQuery): Promise<OrderPage> {
    throw new Error('TODO(reto): findPage');
  }

  async update(order: Order): Promise<Order>;
  async update(order: Order, version: number): Promise<Order>;
  async update(order: Order, version?: number): Promise<Order> {
    throw new Error('TODO(reto): update');
  }

  private async queryPage(limit: number, cursor?: string): Promise<OrderPage> {
    throw new Error('TODO(reto): queryPage');
  }

  private normalizeListArguments(
    cursorOrLimitOrQuery?: string | number | OrderPageQuery,
    limitOrCursor?: string | number,
  ): OrderPageQuery {
    throw new Error('TODO(reto): normalizeListArguments');
  }

  private normalizeLimit(value: unknown): number {
    throw new Error('TODO(reto): normalizeLimit');
  }

  private normalizeVersion(value: number): number {
    throw new Error('TODO(reto): normalizeVersion');
  }

  private encodeCursor(key: Record<string, unknown>): string {
    throw new Error('TODO(reto): encodeCursor');
  }

  private decodeCursor(cursor: string): Record<string, unknown> {
    throw new Error('TODO(reto): decodeCursor');
  }

  private toOrder(item: Record<string, unknown>, fallback?: Order): Order {
    throw new Error('TODO(reto): toOrder');
  }

  private toOrderItem(value: unknown): OrderItem {
    throw new Error('TODO(reto): toOrderItem');
  }

  private getSender(): DynamoCommandSender {
    throw new Error('TODO(reto): getSender');
  }

  private extractSender(candidate: unknown): DynamoCommandSender | undefined {
    if (!this.isRecord(candidate)) {
      return undefined;
    }
    return typeof candidate.send === 'function'
      ? (candidate as unknown as DynamoCommandSender)
      : undefined;
  }

  private extractTableConfig(candidate: unknown): OrderTableConfig | undefined {
    if (!this.isRecord(candidate) || this.extractSender(candidate)) {
      return undefined;
    }
    return candidate as OrderTableConfig;
  }

  private resolveTableName(): string {
    throw new Error('TODO(reto): resolveTableName');
  }

  private resolveIndexName(): string {
    throw new Error('TODO(reto): resolveIndexName');
  }

  private firstString(...values: unknown[]): string | undefined {
    throw new Error('TODO(reto): firstString');
  }

  private stringValue(value: unknown, fallback: string): string {
    throw new Error('TODO(reto): stringValue');
  }

  private numberValue(value: unknown, fallback: number): number {
    throw new Error('TODO(reto): numberValue');
  }

  private isConditionalCheckFailed(error: unknown): boolean {
    throw new Error('TODO(reto): isConditionalCheckFailed');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private asRecord(value: unknown): Record<string, unknown> | undefined {
    throw new Error('TODO(reto): asRecord');
  }
}

// === ARCHIVO: api/src/orders/application/order-deleter.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import * as orderDeletionPort from '../domain/order-deletion-repository.port';
import type { OrderDeletionRepository } from '../domain/order-deletion-repository.port';
import {
  OrderDomainError,
  OrderNotFoundError,
  OrderValidationError,
} from '../domain/order.errors';

const resolvedDeletionToken = (
  orderDeletionPort as unknown as {
    ORDER_DELETION_REPOSITORY_TOKEN?: string | symbol;
  }
).ORDER_DELETION_REPOSITORY_TOKEN;

export const ORDER_DELETION_REPOSITORY_TOKEN: string | symbol =
  resolvedDeletionToken ?? 'ORDER_DELETION_REPOSITORY';

/** Caso de uso de eliminación de órdenes. */
@Injectable()
export class OrderDeleter {
  constructor(
    @Optional()
    @Inject(ORDER_DELETION_REPOSITORY_TOKEN)
    private readonly repository?: OrderDeletionRepository,
  ) {}

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private isNotFoundSignal(error: unknown): boolean {
    throw new Error('TODO(reto): isNotFoundSignal');
  }

  private isMissingResult(result: unknown): boolean {
    throw new Error('TODO(reto): isMissingResult');
  }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { PutCommand } from '@aws-sdk/lib-dynamodb';

import { OrderCreator } from '../orders/application/order-creator.service';
import { OrderValidationError } from '../orders/domain/order.errors';
import { CreateOrderInput, Order } from '../orders/domain/order.model';
import { OrderWriterPort } from '../orders/domain/order-writer.port';
import {
  DynamoOrderWriter,
  OrderAlreadyExistsError,
  PersistenceError,
} from '../orders/infrastructure/persistence/dynamo-order-writer';

function validInput(): CreateOrderInput {
  return {
    customerName: 'Ada Lovelace',
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPriceCents: 1250,
      },
    ],
  };
}

function storedOrder(): Order {
  return {
    orderId: 'order-1',
    customerName: 'Ada Lovelace',
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPriceCents: 1250,
      },
    ],
    status: 'PENDING',
    totalCents: 2500,
    version: 1,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

describe('OrderCreator', () => {
  it('crea una orden valida y la entrega al puerto de escritura', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    create.mockResolvedValue(undefined);
    const writer: OrderWriterPort = { create };
    const creator = new OrderCreator(writer);

    const order = await creator.create(validInput());

    expect(order.orderId).toEqual(expect.any(String));
    expect(order.status).toBe('PENDING');
    expect(order.version).toBe(1);
    expect(order.totalCents).toBe(2500);
    expect(order.createdAt).toBe(order.updatedAt);
    expect(create).toHaveBeenCalledTimes(1);
    expect(create).toHaveBeenCalledWith(order);
  });

  it('rechaza una orden sin items', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    const creator = new OrderCreator({ create });

    await expect(
      creator.create({ customerName: 'Ada Lovelace', items: [] }),
    ).rejects.toBeInstanceOf(OrderValidationError);

    expect(create).not.toHaveBeenCalled();
  });

  it('rechaza cantidades no positivas', async () => {
    const create = jest.fn<Promise<void>, [Order]>();
    const creator = new OrderCreator({ create });
    const input = validInput();
    input.items[0].quantity = 0;

    const error = await creator
      .create(input)
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(OrderValidationError);
    expect((error as OrderValidationError).issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'items[0].quantity' }),
      ]),
    );
    expect(create).not.toHaveBeenCalled();
  });

  it('no confirma la orden si falla la escritura', async () => {
    const failure = new PersistenceError('write failed');
    const create = jest.fn<Promise<void>, [Order]>();
    create.mockRejectedValue(failure);
    const creator = new OrderCreator({ create });

    const result = await creator
      .create(validInput())
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(result).toBe(failure);
    expect(create).toHaveBeenCalledTimes(1);
  });
});

describe('DynamoOrderWriter', () => {
  it('escribe con condicion de no sobrescritura', async () => {
    const send = jest.fn();
    send.mockResolvedValue(undefined);
    const writer = new DynamoOrderWriter(
      { send },
      { tableName: 'orders-table' },
    );
    const order = storedOrder();

    await writer.put(order);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as PutCommand;
    expect(command).toBeInstanceOf(PutCommand);
    expect(command.input.TableName).toBe('orders-table');
    expect(command.input.Item).toEqual(
      expect.objectContaining({
        ...order,
        entityType: 'ORDER',
      }),
    );
    expect(command.input.ConditionExpression).toBe(
      'attribute_not_exists(orderId)',
    );
  });

  it('traduce una condicion fallida a orden duplicada', async () => {
    const conditionalError = new ConditionalCheckFailedException({
      message: 'The conditional request failed',
      $metadata: {},
    });
    const send = jest.fn();
    send.mockRejectedValue(conditionalError);
    const writer = new DynamoOrderWriter(
      { send },
      { tableName: 'orders-table' },
    );

    const error = await writer
      .put(storedOrder())
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(OrderAlreadyExistsError);
    expect((error as OrderAlreadyExistsError).orderId).toBe('order-1');
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('traduce un fallo del cliente a error de persistencia', async () => {
    const cause = Object.assign(new Error('socket timeout'), {
      name: 'TimeoutError',
    });
    const send = jest.fn();
    send.mockRejectedValue(cause);
    const writer = new DynamoOrderWriter(
      { send },
      { tableName: 'orders-table' },
    );

    const error = await writer
      .put(storedOrder())
      .then(() => null)
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(PersistenceError);
    expect((error as PersistenceError).cause).toBe(cause);
    expect(send).toHaveBeenCalledTimes(1);
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { GetCommand, QueryCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { Order, OrderPage } from '../orders/domain/order.model';
import {
  InvalidOrderStateError,
  OrderNotFoundError,
  OrderVersionConflictError,
} from '../orders/domain/order.errors';
import { OrderReader } from '../orders/application/order-reader.service';
import { OrderUpdater } from '../orders/application/order-updater.service';
import { DynamoOrderRepository } from '../orders/infrastructure/persistence/dynamo-order-repository';
import { PersistenceError } from '../orders/infrastructure/persistence/dynamo-order-writer';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    orderId: 'order-1',
    customerName: 'Ada Lovelace',
    items: [{ productId: 'book-1', quantity: 2, unitPriceCents: 1500 }],
    status: 'PENDING',
    totalCents: 3000,
    version: 3,
    createdAt: '2025-01-10T10:00:00.000Z',
    updatedAt: '2025-01-10T10:00:00.000Z',
    ...overrides,
  };
}

function buildRepository(send: jest.Mock): DynamoOrderRepository {
  return new DynamoOrderRepository(
    { send } as any,
    { tableName: 'orders-test' } as any,
  );
}

describe('OrderReader', () => {
  it('devuelve una orden existente', async () => {
    const order = buildOrder();
    const repository = {
      findById: jest.fn().mockResolvedValue(order),
      findPage: jest.fn(),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.getById(order.orderId)).resolves.toEqual(order);
    expect(repository.findById).toHaveBeenCalledWith(order.orderId);
  });

  it('lista las ordenes disponibles', async () => {
    const page: OrderPage = {
      items: [buildOrder()],
      nextCursor: 'next-cursor',
    };
    const repository = {
      findById: jest.fn(),
      findPage: jest.fn().mockResolvedValue(page),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.list({ limit: 2, cursor: 'current-cursor' })).resolves.toEqual(page);
    expect(repository.findPage).toHaveBeenCalledWith({
      limit: 2,
      cursor: 'current-cursor',
    });
  });

  it('informa una orden inexistente', async () => {
    const repository = {
      findById: jest.fn().mockResolvedValue(null),
      findPage: jest.fn(),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.getById('missing-order')).rejects.toBeInstanceOf(OrderNotFoundError);
  });

  it('devuelve una lista vacia cuando no hay ordenes', async () => {
    const repository = {
      findById: jest.fn(),
      findPage: jest.fn().mockResolvedValue({ items: [] }),
    };
    const reader = new OrderReader(repository as any);

    await expect(reader.list({ limit: 10 })).resolves.toEqual({ items: [] });
  });
});

describe('OrderUpdater', () => {
  it('actualiza campos permitidos de una orden existente', async () => {
    const current = buildOrder({ version: 3, status: 'PENDING' });
    const repository = {
      findById: jest.fn().mockResolvedValue(current),
      update: jest.fn().mockImplementation(async (order: Order) => order),
    };
    const updater = new OrderUpdater(repository as any);

    const result = await updater.update(current.orderId, {
      customerName: 'Grace Hopper',
      version: current.version,
    });

    expect(result.customerName).toBe('Grace Hopper');
    expect(repository.update).toHaveBeenCalledTimes(1);
    const persisted = repository.update.mock.calls[0][0] as Order;
    expect(persisted.customerName).toBe('Grace Hopper');
    expect(persisted.version).toBeGreaterThanOrEqual(current.version);
  });

  it('rechaza una transicion de estado invalida', async () => {
    const current = buildOrder({ status: 'CANCELLED', version: 2 });
    const repository = {
      findById: jest.fn().mockResolvedValue(current),
      update: jest.fn(),
    };
    const updater = new OrderUpdater(repository as any);

    await expect(
      updater.update(current.orderId, { status: 'PENDING', version: 2 }),
    ).rejects.toBeInstanceOf(InvalidOrderStateError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente al actualizar', async () => {
    const repository = {
      findById: jest.fn().mockResolvedValue(null),
      update: jest.fn(),
    };
    const updater = new OrderUpdater(repository as any);

    await expect(
      updater.update('missing-order', { customerName: 'Nuevo nombre', version: 1 }),
    ).rejects.toBeInstanceOf(OrderNotFoundError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('rechaza una version obsoleta', async () => {
    const current = buildOrder({ version: 5 });
    const conflict = new OrderVersionConflictError(current.orderId, current.version);
    const repository = {
      findById: jest.fn().mockResolvedValue(current),
      update: jest.fn().mockRejectedValue(conflict),
    };
    const updater = new OrderUpdater(repository as any);

    await expect(
      updater.update(current.orderId, {
        customerName: 'Cambio concurrente',
        version: current.version,
      }),
    ).rejects.toBeInstanceOf(OrderVersionConflictError);
    expect(repository.update).toHaveBeenCalledTimes(1);
  });
});

describe('DynamoOrderRepository', () => {
  it('lee y pagina ordenes desde DynamoDB', async () => {
    const order = buildOrder();
    const startKey = { orderId: 'order-0', entityType: 'ORDER', createdAt: '2025-01-09' };
    const lastKey = { orderId: order.orderId, entityType: 'ORDER', createdAt: order.createdAt };
    const cursor = Buffer.from(JSON.stringify(startKey), 'utf8').toString('base64url');
    const send = jest
      .fn()
      .mockResolvedValueOnce({ Item: order })
      .mockResolvedValueOnce({ Items: [order], LastEvaluatedKey: lastKey });
    const repository = buildRepository(send);

    await expect(repository.getById(order.orderId)).resolves.toEqual(order);
    expect(send.mock.calls[0][0]).toBeInstanceOf(GetCommand);

    const page = await repository.list({ limit: 2, cursor });
    const query = send.mock.calls[1][0] as QueryCommand;

    expect(query).toBeInstanceOf(QueryCommand);
    expect(query.input).toMatchObject({
      TableName: 'orders-test',
      IndexName: 'entityType-createdAt-index',
      Limit: 2,
      ExclusiveStartKey: startKey,
    });
    expect(page.items).toEqual([order]);
    expect(page.nextCursor).toBeDefined();
    expect(
      JSON.parse(Buffer.from(page.nextCursor as string, 'base64url').toString('utf8')),
    ).toEqual(lastKey);
  });

  it('actualiza con condicion de version', async () => {
    const order = buildOrder({ version: 4 });
    const updated: Order = {
      ...order,
      version: 5,
      updatedAt: '2025-01-10T11:00:00.000Z',
    };
    const send = jest.fn().mockResolvedValue({ Attributes: updated });
    const repository = buildRepository(send);

    await expect(repository.update(order, order.version)).resolves.toEqual(updated);

    const command = send.mock.calls[0][0] as UpdateCommand;
    expect(command).toBeInstanceOf(UpdateCommand);
    expect(command.input.Key).toEqual({ orderId: order.orderId });
    expect(command.input.ConditionExpression).toContain('version = :expectedVersion');
    expect(command.input.ExpressionAttributeValues).toMatchObject({
      ':expectedVersion': 4,
    });
  });

  it('traduce una lectura fallida a error de persistencia', async () => {
    const cause = new Error('timeout de lectura');
    const send = jest.fn().mockRejectedValue(cause);
    const repository = buildRepository(send);

    const error = await repository.getById('order-1').catch((caught) => caught);

    expect(error).toBeInstanceOf(PersistenceError);
    expect((error as Error).cause).toBe(cause);
  });

  it('traduce una condicion de version fallida a conflicto', async () => {
    const order = buildOrder({ version: 7 });
    const conditionalError = Object.assign(new Error('conditional check failed'), {
      name: 'ConditionalCheckFailedException',
    });
    const send = jest.fn().mockRejectedValue(conditionalError);
    const repository = buildRepository(send);

    const error = await repository
      .update(order, order.version)
      .catch((caught) => caught);

    expect(error).toBeInstanceOf(OrderVersionConflictError);
    expect((error as OrderVersionConflictError).expectedVersion).toBe(7);
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { OrderDeleter } from '../orders/application/order-deleter.service';
import { OrderDeletionRepository } from '../orders/domain/order-deletion-repository.port';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../orders/domain/order.errors';
import { PersistenceError } from '../orders/infrastructure/persistence/dynamo-order-writer';

describe('OrderDeleter', () => {
  it('elimina una orden existente', async () => {
    const repository: OrderDeletionRepository = {
      delete: jest.fn().mockResolvedValue(undefined),
    };
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete('order-1')).resolves.toBeUndefined();
    expect(repository.delete).toHaveBeenCalledTimes(1);
    expect(repository.delete).toHaveBeenCalledWith('order-1');
  });

  it('rechaza un identificador vacio', async () => {
    const repository: OrderDeletionRepository = {
      delete: jest.fn(),
    };
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete('   ')).rejects.toBeInstanceOf(OrderValidationError);
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it('informa una orden inexistente', async () => {
    const repository: OrderDeletionRepository = {
      delete: jest.fn().mockRejectedValue(new OrderNotFoundError('missing-order')),
    };
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete('missing-order')).rejects.toBeInstanceOf(
      OrderNotFoundError,
    );
    expect(repository.delete).toHaveBeenCalledWith('missing-order');
  });

  it('propaga un fallo de persistencia sin reportar exito', async () => {
    const persistenceError = new PersistenceError('fallo al eliminar', {
      cause: new Error('timeout'),
    });
    const repository: OrderDeletionRepository = {
      delete: jest.fn().mockRejectedValue(persistenceError),
    };
    const deleter = new OrderDeleter(repository);

    const error = await deleter.delete('order-1').catch((caught) => caught);

    expect(error).toBe(persistenceError);
    expect(repository.delete).toHaveBeenCalledWith('order-1');
  });
});

// === ARCHIVO: api/src/orders/infrastructure/config/order-table.config.ts ===
import { Provider } from '@nestjs/common';

/** Token de inyección de la configuración de persistencia de pedidos. */
export const ORDER_TABLE_CONFIG_TOKEN = Symbol('ORDER_TABLE_CONFIG_TOKEN');
export const ORDER_TABLE_CONFIG = ORDER_TABLE_CONFIG_TOKEN;

export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_ORDERS_INDEX_NAME = 'entityType-createdAt-index';
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_DYNAMODB_ENDPOINT = 'http://localhost:8000';
export const DEFAULT_ORDER_ENTITY_TYPE = 'ORDER';

/** Valores que puede recibir la configuración sin obligar a definirlos todos. */
export interface OrderTableConfigValues {
  tableName?: string;
  indexName?: string;
  region?: string;
  endpoint?: string;
  entityType?: string;
}

function readEnvironment(...names: string[]): string | undefined {
  for (const name of names) {
    const value = process.env[name];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

/**
 * Configuración efectiva de la tabla.
 *
 * Los valores explícitos tienen prioridad sobre el entorno. La región, la
 * tabla, el índice y el endpoint local siempre tienen un valor por defecto,
 * de modo que la ausencia de variables de entorno no impide arrancar NestJS.
 */
export class OrderTableConfig {
  readonly tableName: string;
  readonly region: string;
  readonly indexName?: string;
  readonly endpoint?: string;
  readonly entityType?: string;

  constructor();
  constructor(values: OrderTableConfigValues);
  constructor(tableName: string, region?: string, endpoint?: string);
  constructor(
    valuesOrTableName: OrderTableConfigValues | string = {},
    region?: string,
    endpoint?: string,
  ) {
    const values: OrderTableConfigValues =
      typeof valuesOrTableName === 'string'
        ? { tableName: valuesOrTableName, region, endpoint }
        : valuesOrTableName;

    this.tableName =
      firstNonBlank(
        values.tableName,
        readEnvironment(
          'ORDERS_TABLE_NAME',
          'ORDERS_TABLE',
          'DYNAMODB_TABLE_NAME',
          'DYNAMODB_ORDERS_TABLE',
          'TABLE_NAME',
        ),
      ) ?? DEFAULT_ORDERS_TABLE_NAME;

    this.region =
      firstNonBlank(
        values.region,
        readEnvironment('AWS_REGION', 'AWS_DEFAULT_REGION', 'DYNAMODB_REGION'),
      ) ?? DEFAULT_AWS_REGION;

    this.indexName =
      firstNonBlank(
        values.indexName,
        readEnvironment(
          'ORDERS_TABLE_INDEX_NAME',
          'ORDER_TABLE_INDEX_NAME',
          'DYNAMODB_INDEX_NAME',
        ),
      ) ?? DEFAULT_ORDERS_INDEX_NAME;

    this.endpoint =
      firstNonBlank(
        values.endpoint,
        readEnvironment(
          'DYNAMODB_ENDPOINT',
          'DYNAMODB_LOCAL_ENDPOINT',
          'AWS_ENDPOINT_URL_DYNAMODB',
          'AWS_ENDPOINT_URL',
        ),
      ) ?? DEFAULT_DYNAMODB_ENDPOINT;

    this.entityType =
      firstNonBlank(values.entityType, readEnvironment('ORDER_ENTITY_TYPE')) ??
      DEFAULT_ORDER_ENTITY_TYPE;
  }
}

/** Construye la configuración aplicando primero los valores del proceso. */
export function createOrderTableConfig(
  overrides: OrderTableConfigValues = {},
): OrderTableConfig {
  return new OrderTableConfig(overrides);
}

/** Alias funcional útil para factorías y pruebas de integración. */
export function orderTableConfigFactory(): OrderTableConfig {
  return createOrderTableConfig();
}

/** Proveedor NestJS; no abre conexiones ni valida servicios externos. */
export const orderTableConfigProvider: Provider = {
  provide: ORDER_TABLE_CONFIG_TOKEN,
  useFactory: (): OrderTableConfig => createOrderTableConfig(),
};

export const ORDER_TABLE_CONFIG_PROVIDER = orderTableConfigProvider;

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamo.providers.ts ===
import { Provider } from '@nestjs/common';
import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  DEFAULT_AWS_REGION,
  DEFAULT_DYNAMODB_ENDPOINT,
  ORDER_TABLE_CONFIG,
  ORDER_TABLE_CONFIG_TOKEN,
  OrderTableConfig,
  createOrderTableConfig,
  orderTableConfigProvider,
} from '../config/order-table.config';

/** Token con el que los adaptadores reciben el DocumentClient. */
export const DYNAMO_DOCUMENT_CLIENT_TOKEN = Symbol(
  'DYNAMO_DOCUMENT_CLIENT_TOKEN',
);
export const DYNAMO_DOCUMENT_CLIENT = DYNAMO_DOCUMENT_CLIENT_TOKEN;
export const DYNAMODB_DOCUMENT_CLIENT_TOKEN = DYNAMO_DOCUMENT_CLIENT_TOKEN;
export const DYNAMODB_DOCUMENT_CLIENT = DYNAMO_DOCUMENT_CLIENT_TOKEN;

/**
 * Alias del tipo DocumentClient para los adaptadores que lo tipan por nombre.
 * Se exporta como tipo para no crear un valor en tiempo de ejecución.
 */
export type DynamoDocumentClient = DynamoDBDocumentClient;

export {
  ORDER_TABLE_CONFIG,
  ORDER_TABLE_CONFIG_TOKEN,
  orderTableConfigProvider,
};

function firstNonBlank(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

/**
 * Crea el cliente documental sin ejecutar operaciones de red.
 *
 * Las credenciales se omiten deliberadamente: el SDK utiliza su cadena de
 * proveedores por defecto. El endpoint local permite desarrollar con
 * DynamoDB Local y puede sustituirse mediante configuración o entorno.
 */
export function createDynamoDocumentClient(
  config?: OrderTableConfig,
): DynamoDBDocumentClient {
  const fallback = createOrderTableConfig();
  const region =
    firstNonBlank(config?.region, fallback.region) ?? DEFAULT_AWS_REGION;
  const endpoint =
    firstNonBlank(config?.endpoint, fallback.endpoint) ??
    DEFAULT_DYNAMODB_ENDPOINT;

  const clientConfig: DynamoDBClientConfig = { region };
  if (endpoint.length > 0) {
    clientConfig.endpoint = endpoint;
  }

  const client = new DynamoDBClient(clientConfig);

  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/**
 * La configuración se inyecta de forma opcional para que un módulo que solo
 * registre este proveedor siga arrancando con los valores locales por defecto.
 */
export const dynamoDocumentClientProvider: Provider = {
  provide: DYNAMO_DOCUMENT_CLIENT_TOKEN,
  inject: [{ token: ORDER_TABLE_CONFIG_TOKEN, optional: true }],
  useFactory: (config?: OrderTableConfig): DynamoDBDocumentClient =>
    createDynamoDocumentClient(config),
};

export const dynamoDBDocumentClientProvider = dynamoDocumentClientProvider;

/** Conjunto autocontenido: configuración de tabla y cliente documental. */
export const dynamoProviders: Provider[] = [
  orderTableConfigProvider,
  dynamoDocumentClientProvider,
];

export const dynamoPersistenceProviders = dynamoProviders;
export const ordersDynamoProviders = dynamoProviders;

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamo-order-deleter.ts ===
import { Inject, Injectable, Logger, Optional } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DeleteCommand, DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

import { Order } from '../../domain/order.model';
import {
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/order.errors';
import { OrderDeletionRepository } from '../../domain/order-deletion-repository.port';
import { OrderTableConfig } from '../config/order-table.config';
import {
  DYNAMO_DOCUMENT_CLIENT_TOKEN,
  DynamoDocumentClient,
} from './dynamo.providers';
import { PersistenceError } from './dynamo-order-writer';

type OrderId = Order['orderId'];

/** Superficie minima del cliente documental que necesita el adaptador. */
interface DynamoCommandSender {
  send(command: unknown): Promise<unknown>;
}

/**
 * Adaptador de salida para la eliminacion condicional de pedidos en DynamoDB.
 *
 * La clave de la tabla es orderId. La condicion attribute_exists(orderId)
 * hace atomica la operacion: si el pedido ya no existe, el SDK lanza
 * ConditionalCheckFailedException y el adaptador lo traduce a
 * OrderNotFoundError para que el caso de uso responda 404.
 *
 * El cliente documental se recibe por inyeccion mediante el token del modulo
 * (DocumentClient es un alias de tipo y no existe en runtime, por eso el
 * parametro necesita @Inject). Si el modulo no lo provee, se construye de
 * forma perezosa usando la cadena de credenciales por defecto del SDK y
 * configuracion no secreta del entorno. Nunca se bloquea el arranque.
 */
@Injectable()
export class DynamoOrderDeleter implements OrderDeletionRepository {
  private readonly logger = new Logger(DynamoOrderDeleter.name);
  private readonly sender?: DynamoCommandSender;
  private readonly tableConfig?: OrderTableConfig;
  private fallbackSender?: DynamoCommandSender;

  constructor(
    @Optional()
    @Inject(DYNAMO_DOCUMENT_CLIENT_TOKEN)
    client?: DynamoDocumentClient,
    @Optional() tableConfig?: OrderTableConfig,
  ) {
    this.sender = this.extractSender(client);
    this.tableConfig = tableConfig;
  }

  async delete(orderId: OrderId): Promise<void> {
    const id = this.normalizeId(orderId);
    const command = new DeleteCommand({
      TableName: this.resolveTableName(),
      Key: { orderId: id },
      ConditionExpression: 'attribute_exists(orderId)',
      ReturnValues: 'NONE',
    });

    try {
      await this.getSender().send(command);
    } catch (error) {
      if (this.isConditionalCheckFailed(error)) {
        this.logger.warn(`No se encontro el pedido ${id} para eliminar.`);
        throw new OrderNotFoundError(id);
      }

      this.logger.error(
        `Fallo la eliminacion del pedido ${id}: ${this.errorMessage(error)}`,
      );
      throw new PersistenceError(
        'No fue posible eliminar el pedido en DynamoDB.',
        { cause: error },
      );
    }
  }

  private normalizeId(orderId: OrderId): OrderId {
    const normalized = typeof orderId === 'string' ? orderId.trim() : '';
    if (normalized.length === 0) {
      throw OrderValidationError.fromIssues([
        {
          field: 'orderId',
          message: 'El identificador del pedido es obligatorio.',
        },
      ]);
    }
    return normalized;
  }

  private getSender(): DynamoCommandSender {
    if (this.sender) {
      return this.sender;
    }
    if (!this.fallbackSender) {
      this.fallbackSender = this.createFallbackSender();
    }
    return this.fallbackSender;
  }

  private createFallbackSender(): DynamoCommandSender {
    const endpoint = this.resolveEndpoint();
    const client = new DynamoDBClient({
      region: this.resolveRegion(),
      ...(endpoint ? { endpoint } : {}),
    });
    const documentClient = DynamoDBDocumentClient.from(client, {
      marshallOptions: { removeUndefinedValues: true },
    });
    return documentClient as unknown as DynamoCommandSender;
  }

  private extractSender(candidate: unknown): DynamoCommandSender | undefined {
    if (
      this.isRecord(candidate) &&
      typeof candidate.send === 'function'
    ) {
      return candidate as unknown as DynamoCommandSender;
    }
    return undefined;
  }

  private resolveTableName(): string {
    return (
      this.configString('tableName', 'ordersTableName', 'table', 'name') ??
      this.envString(
        'ORDERS_TABLE_NAME',
        'ORDER_TABLE_NAME',
        'DYNAMODB_TABLE_NAME',
        'TABLE_NAME',
      ) ??
      'orders'
    );
  }

  private resolveRegion(): string {
    return (
      this.configString('region') ??
      this.envString('AWS_REGION', 'AWS_DEFAULT_REGION') ??
      'us-east-1'
    );
  }

  private resolveEndpoint(): string | undefined {
    return (
      this.configString('endpoint', 'dynamoDbEndpoint', 'dynamodbEndpoint') ??
      this.envString(
        'DYNAMODB_ENDPOINT',
        'AWS_ENDPOINT_URL_DYNAMODB',
        'AWS_ENDPOINT_URL',
      )
    );
  }

  private configString(...keys: string[]): string | undefined {
    const source: unknown = this.tableConfig;
    if (!this.isRecord(source)) {
      return undefined;
    }
    for (const key of keys) {
      const value = source[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  private envString(...keys: string[]): string | undefined {
    for (const key of keys) {
      const value = process.env[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  private isConditionalCheckFailed(error: unknown): boolean {
    if (!this.isRecord(error)) {
      return false;
    }
    const name = typeof error.name === 'string' ? error.name : '';
    const code = typeof error.code === 'string' ? error.code : '';
    const type = typeof error.__type === 'string' ? error.__type : '';
    return (
      name === 'ConditionalCheckFailedException' ||
      code === 'ConditionalCheckFailedException' ||
      type.includes('ConditionalCheckFailedException')
    );
  }

  private errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}

// === ARCHIVO: api/src/orders/infrastructure/http/orders.dto.ts ===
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

// === ARCHIVO: api/src/orders/infrastructure/http/orders.controller.ts ===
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

// === ARCHIVO: api/src/orders/infrastructure/http/order-exception.filter.ts ===
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import {
  InvalidOrderStateError,
  OrderDomainError,
  OrderErrorCode,
  OrderNotFoundError,
  OrderValidationError,
  OrderValidationIssue,
  OrderVersionConflictError,
} from '../../domain/order.errors';

/** Cuerpo uniforme de error que expone la API de pedidos. */
interface OrderErrorBody {
  statusCode: number;
  error: string;
  message: string;
  code?: OrderErrorCode;
  issues?: readonly OrderValidationIssue[];
  path: string;
  timestamp: string;
}

/** Resultado de traducir una excepción de dominio a semántica HTTP. */
interface ResolvedDomainError {
  statusCode: number;
  error: string;
  message: string;
  code: OrderErrorCode;
  issues?: readonly OrderValidationIssue[];
}

/**
 * Filtro de borde HTTP del módulo de pedidos.
 *
 * Traduce los errores del dominio a códigos HTTP sin filtrar mensajes internos
 * de infraestructura. Las excepciones que ya son HttpException conservan su
 * estado y cuerpo; cualquier otro error se registra y se responde como 500
 * genérico. El controlador puede lanzarlo o registrarlo a nivel de módulo.
 */
@Catch()
export class OrderExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(OrderExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();

    if (exception instanceof HttpException) {
      this.respondWithHttpException(exception, request, response);
      return;
    }

    const resolved = this.resolveDomainError(exception);
    if (resolved) {
      response
        .status(resolved.statusCode)
        .json(
          this.buildBody(
            resolved.statusCode,
            resolved.error,
            resolved.message,
            request,
            resolved.code,
            resolved.issues,
          ),
        );
      return;
    }

    const detail = exception instanceof Error ? exception.message : 'Unknown exception';
    this.logger.error(
      `Unhandled exception on ${request.method} ${request.originalUrl ?? request.url}: ${detail}`,
      exception instanceof Error ? exception.stack : undefined,
    );
    response
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json(
        this.buildBody(
          HttpStatus.INTERNAL_SERVER_ERROR,
          'Internal Server Error',
          'Ocurrió un error interno al procesar la orden.',
          request,
        ),
      );
  }

  /** Mapeo explícito: validación 400, inexistencia 404 y conflictos 409. */
  private resolveDomainError(exception: unknown): ResolvedDomainError | undefined {
    if (exception instanceof OrderValidationError) {
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Bad Request',
        message: exception.message,
        code: exception.code,
        issues: exception.issues,
      };
    }
    if (exception instanceof OrderNotFoundError) {
      return {
        statusCode: HttpStatus.NOT_FOUND,
        error: 'Not Found',
        message: exception.message,
        code: exception.code,
      };
    }
    if (exception instanceof InvalidOrderStateError) {
      return {
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        message: exception.message,
        code: exception.code,
      };
    }
    if (exception instanceof OrderVersionConflictError) {
      return {
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        message: exception.message,
        code: exception.code,
      };
    }
    if (exception instanceof OrderDomainError) {
      return {
        statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        error: 'Unprocessable Entity',
        message: exception.message,
        code: exception.code,
      };
    }
    return undefined;
  }

  /** Respeta el contrato de las excepciones HTTP ya construidas por NestJS. */
  private respondWithHttpException(
    exception: HttpException,
    request: Request,
    response: Response,
  ): void {
    const statusCode = exception.getStatus();
    const payload = exception.getResponse();
    const normalized: Record<string, unknown> =
      typeof payload === 'string' ? { message: payload } : (payload as Record<string, unknown>);

    response.status(statusCode).json({
      ...normalized,
      statusCode,
      path: request.originalUrl ?? request.url,
      timestamp: new Date().toISOString(),
    });
  }

  private buildBody(
    statusCode: number,
    error: string,
    message: string,
    request: Request,
    code?: OrderErrorCode,
    issues?: readonly OrderValidationIssue[],
  ): OrderErrorBody {
    return {
      statusCode,
      error,
      message,
      ...(code !== undefined ? { code } : {}),
      ...(issues !== undefined && issues.length > 0 ? { issues } : {}),
      path: request.originalUrl ?? request.url,
      timestamp: new Date().toISOString(),
    };
  }
}

// === ARCHIVO: api/src/orders/orders.module.ts ===
import { DynamoDBClient, type DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { Module, type Provider } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { OrderCreator, type OrderCreatorWriter } from './application/order-creator.service';
import { OrderDeleter } from './application/order-deleter.service';
import { OrderReader, type OrderReaderRepository } from './application/order-reader.service';
import { OrderUpdater, type OrderUpdaterRepository } from './application/order-updater.service';
import { ORDER_DELETION_REPOSITORY, type OrderDeletionRepository } from './domain/order-deletion-repository.port';
import { ORDER_READ_REPOSITORY } from './domain/order-read-repository.port';
import { ORDER_UPDATE_REPOSITORY } from './domain/order-update-repository.port';
import { ORDER_WRITER } from './domain/order-writer.port';
import { OrderTableConfig, ORDER_TABLE_CONFIG } from './infrastructure/config/order-table.config';
import { OrderExceptionFilter } from './infrastructure/http/order-exception.filter';
import { OrdersController } from './infrastructure/http/orders.controller';
import { DynamoOrderDeleter } from './infrastructure/persistence/dynamo-order-deleter';
import { DynamoOrderRepository } from './infrastructure/persistence/dynamo-order-repository';
import { DynamoOrderWriter } from './infrastructure/persistence/dynamo-order-writer';
import {
  DYNAMO_DOCUMENT_CLIENT,
  type DynamoDocumentClient,
} from './infrastructure/persistence/dynamo.providers';

/**
 * Construye el cliente compartido de DynamoDB.
 *
 * El SDK resuelve credenciales y región mediante su cadena por defecto. La
 * construcción del cliente no abre conexiones, por lo que un servicio externo
 * no disponible no impide que la aplicación termine de arrancar.
 */
function createDocumentClient(config: OrderTableConfig): DynamoDocumentClient {
  const settings: DynamoDBClientConfig = {
    region: config.region,
  };

  if (config.endpoint !== undefined && config.endpoint.length > 0) {
    settings.endpoint = config.endpoint;
  }

  const client = new DynamoDBClient(settings);
  const documentClient = DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
    },
  });

  return documentClient as unknown as DynamoDocumentClient;
}

const configurationProviders: Provider[] = [
  {
    provide: ORDER_TABLE_CONFIG,
    useFactory: (): OrderTableConfig => new OrderTableConfig(),
  },
  {
    provide: DYNAMO_DOCUMENT_CLIENT,
    useFactory: createDocumentClient,
    inject: [ORDER_TABLE_CONFIG],
  },
];

const persistenceProviders: Provider[] = [
  {
    provide: DynamoOrderWriter,
    useFactory: (client: DynamoDocumentClient, tableConfig: OrderTableConfig) =>
      new DynamoOrderWriter(client, tableConfig),
    inject: [DYNAMO_DOCUMENT_CLIENT, ORDER_TABLE_CONFIG],
  },
  {
    provide: ORDER_WRITER,
    useExisting: DynamoOrderWriter,
  },
  {
    provide: DynamoOrderRepository,
    useFactory: (client: DynamoDocumentClient, tableConfig: OrderTableConfig) =>
      new DynamoOrderRepository(client, tableConfig),
    inject: [DYNAMO_DOCUMENT_CLIENT, ORDER_TABLE_CONFIG],
  },
  {
    provide: ORDER_READ_REPOSITORY,
    useExisting: DynamoOrderRepository,
  },
  {
    provide: ORDER_UPDATE_REPOSITORY,
    useExisting: DynamoOrderRepository,
  },
  {
    provide: DynamoOrderDeleter,
    useFactory: (client: DynamoDocumentClient, tableConfig: OrderTableConfig) =>
      new DynamoOrderDeleter(client, tableConfig),
    inject: [DYNAMO_DOCUMENT_CLIENT, ORDER_TABLE_CONFIG],
  },
  {
    provide: ORDER_DELETION_REPOSITORY,
    useExisting: DynamoOrderDeleter,
  },
];

/**
 * Los casos de uso reciben exclusivamente contratos del dominio. Las fábricas
 * hacen explícita la composición y evitan que los decoradores de persistencia
 * se propaguen hacia la capa de aplicación.
 */
const applicationProviders: Provider[] = [
  {
    provide: OrderCreator,
    useFactory: (writer: OrderCreatorWriter) => new OrderCreator(writer),
    inject: [ORDER_WRITER],
  },
  {
    provide: OrderReader,
    useFactory: (repository: OrderReaderRepository) => new OrderReader(repository),
    inject: [ORDER_READ_REPOSITORY],
  },
  {
    provide: OrderUpdater,
    useFactory: (repository: OrderUpdaterRepository, reader: OrderReader) =>
      new OrderUpdater(repository, reader),
    inject: [ORDER_UPDATE_REPOSITORY, OrderReader],
  },
  {
    provide: OrderDeleter,
    useFactory: (repository: OrderDeletionRepository) => new OrderDeleter(repository),
    inject: [ORDER_DELETION_REPOSITORY],
  },
];

@Module({
  controllers: [OrdersController],
  providers: [
    ...configurationProviders,
    ...persistenceProviders,
    ...applicationProviders,
    OrderExceptionFilter,
    {
      provide: APP_FILTER,
      useExisting: OrderExceptionFilter,
    },
  ],
  exports: [OrderCreator, OrderReader, OrderUpdater, OrderDeleter],
})
export class OrdersModule {}

// === ARCHIVO: api/src/app.module.ts ===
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

// === ARCHIVO: api/src/main.ts ===
import 'reflect-metadata';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

const DEFAULT_PORT = 3000;

/**
 * Resuelve el puerto sin convertir una variable inválida en un fallo de
 * arranque. El valor por defecto mantiene el contrato local del reto.
 */
function resolvePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    new Logger('Bootstrap').warn(
      `Invalid PORT value "${rawValue}"; falling back to ${DEFAULT_PORT}.`,
    );
    return DEFAULT_PORT;
  }

  return port;
}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: false,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: false,
      },
    }),
  );

  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port, '0.0.0.0');

  new Logger('Bootstrap').log(`Orders API listening on http://localhost:${port}`);
}

void bootstrap().catch((error: unknown) => {
  const detail = error instanceof Error ? (error.stack ?? error.message) : String(error);
  new Logger('Bootstrap').error(`Unable to start Orders API: ${detail}`);
  process.exitCode = 1;
});

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './styles.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@testing-library/react": "16.3.3",
    "@testing-library/user-event": "14.6.15",
    "eslint": "10.17.0",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "vitest": "4.0.18"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/models/order.ts ===
/**
 * Modelos del contrato de órdenes consumido por el cliente.
 * Los importes siempre viajan como enteros en centavos; el formateo es responsabilidad de la vista.
 */

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPriceCents: number;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface CreateOrderInput {
  customerName: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItem[];
  status?: OrderStatus;
  version: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  totalCents: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

export interface ListOrdersQuery {
  limit?: number;
  cursor?: string;
}

export const ORDER_STATUSES: readonly OrderStatus[] = ['PENDING', 'CONFIRMED', 'CANCELLED'];
export const MIN_PAGE_SIZE = 1;
export const MAX_PAGE_SIZE = 50;
export const DEFAULT_PAGE_SIZE = 20;

export function isValidOrderStatus(value: string): value is OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function computeItemsTotalCents(items: readonly OrderItem[]): number {
  return items.reduce((total, item) => total + item.quantity * item.unitPriceCents, 0);
}

// === ARCHIVO: client/src/services/orders-api.ts ===
import type {
  CreateOrderInput,
  ListOrdersQuery,
  Order,
  OrderPage,
  UpdateOrderInput,
} from '../models/order';
import { MAX_PAGE_SIZE, MIN_PAGE_SIZE } from '../models/order';

/**
 * Puerto de acceso a órdenes. Los componentes dependen únicamente de esta interfaz,
 * de modo que las pruebas pueden sustituirla por un doble sin tocar fetch.
 */
export interface OrdersApi {
  createOrder(input: CreateOrderInput): Promise<Order>;
  listOrders(query?: ListOrdersQuery): Promise<OrderPage>;
  getOrder(orderId: string): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(orderId: string): Promise<void>;
}

const DEFAULT_API_URL = 'http://localhost:3000';

export class OrdersApiError extends Error {
  readonly status: number;
  readonly payload: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = 'OrdersApiError';
    this.status = status;
    this.payload = payload;
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

function resolveBaseUrl(): string {
  const configured: string | undefined = import.meta.env.VITE_API_URL;
  const base = configured && configured.trim().length > 0 ? configured.trim() : DEFAULT_API_URL;
  return base.replace(/\/+$/, '');
}

function extractMessage(payload: unknown): string | undefined {
  if (typeof payload === 'string' && payload.length > 0) {
    return payload;
  }
  if (payload && typeof payload === 'object' && 'message' in payload) {
    const message = (payload as { message?: unknown }).message;
    if (typeof message === 'string' && message.length > 0) {
      return message;
    }
  }
  return undefined;
}

function buildListPath(query?: ListOrdersQuery): string {
  const params = new URLSearchParams();
  if (query?.limit !== undefined) {
    if (!Number.isInteger(query.limit) || query.limit < MIN_PAGE_SIZE || query.limit > MAX_PAGE_SIZE) {
      throw new RangeError(`limit debe ser un entero entre ${MIN_PAGE_SIZE} y ${MAX_PAGE_SIZE}`);
    }
    params.set('limit', String(query.limit));
  }
  if (query?.cursor !== undefined && query.cursor.length > 0) {
    params.set('cursor', query.cursor);
  }
  const serialized = params.toString();
  return serialized.length > 0 ? `/orders?${serialized}` : '/orders';
}

class HttpOrdersApi implements OrdersApi {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    return this.request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  async listOrders(query?: ListOrdersQuery): Promise<OrderPage> {
    return this.request<OrderPage>(buildListPath(query), { method: 'GET' });
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.request<Order>(`/orders/${encodeURIComponent(orderId)}`, { method: 'GET' });
  }

  async updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order> {
    return this.request<Order>(`/orders/${encodeURIComponent(orderId)}`, {
      method: 'PUT',
      body: JSON.stringify(input),
    });
  }

  async deleteOrder(orderId: string): Promise<void> {
    await this.request<void>(`/orders/${encodeURIComponent(orderId)}`, { method: 'DELETE' });
  }

  private async request<T>(path: string, init: RequestInit): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');
    if (init.body !== undefined) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(`${this.baseUrl}${path}`, { ...init, headers });

    if (!response.ok) {
      throw await this.toError(response);
    }
    if (response.status === 204) {
      return undefined as T;
    }

    const raw = await response.text();
    if (raw.length === 0) {
      return undefined as T;
    }
    return JSON.parse(raw) as T;
  }

  private async toError(response: Response): Promise<OrdersApiError> {
    const raw = await response.text();
    let payload: unknown;
    if (raw.length > 0) {
      try {
        payload = JSON.parse(raw);
      } catch {
        payload = raw;
      }
    }
    const message = extractMessage(payload) ?? `La API de órdenes respondió con estado ${response.status}`;
    return new OrdersApiError(message, response.status, payload);
  }
}

export function createOrdersApi(baseUrl: string = resolveBaseUrl()): OrdersApi {
  return new HttpOrdersApi(baseUrl.replace(/\/+$/, ''));
}

export const ordersApi: OrdersApi = createOrdersApi();

// === ARCHIVO: client/src/features/orders/CreateOrderForm.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useId, useState, type FormEvent } from 'react';
import {
  computeItemsTotalCents,
  type CreateOrderInput,
  type Order,
  type OrderItem,
} from '../../models/order';
import { createOrdersApi, type OrdersApi } from '../../services/orders-api';

export interface CreateOrderFormProps {
  onCreated?: (order: Order) => void;
}

interface ItemDraft {
  productId: string;
  quantity: string;
  unitPriceCents: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3000';
const ordersApi: OrdersApi = createOrdersApi(API_BASE_URL);

function emptyItem(): ItemDraft {
  return { productId: '', quantity: '1', unitPriceCents: '' };
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }
  }
  return fallback;
}

function normalizeItems(drafts: ItemDraft[]): { items: OrderItem[]; error?: string } {
  const meaningfulDrafts = drafts.filter(
    (draft) =>
      draft.productId.trim().length > 0 ||
      draft.quantity.trim().length > 0 ||
      draft.unitPriceCents.trim().length > 0,
  );

  if (meaningfulDrafts.length === 0) {
    return { items: [], error: 'Agrega al menos un item a la orden.' };
  }

  const items: OrderItem[] = [];
  for (const [index, draft] of meaningfulDrafts.entries()) {
    const productId = draft.productId.trim();
    const quantity = Number(draft.quantity);
    const unitPriceCents = Number(draft.unitPriceCents);

    if (!productId || draft.quantity.trim().length === 0 || draft.unitPriceCents.trim().length === 0) {
      return {
        items: [],
        error: `Completa el producto, la cantidad y el precio del item ${index + 1}.`,
      };
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return {
        items: [],
        error: `La cantidad del item ${index + 1} debe ser un entero mayor o igual que 1.`,
      };
    }
    if (!Number.isInteger(unitPriceCents) || unitPriceCents < 0) {
      return {
        items: [],
        error: `El precio del item ${index + 1} debe ser un entero en centavos mayor o igual que 0.`,
      };
    }

    items.push({ productId, quantity, unitPriceCents });
  }

  return { items };
}

export function CreateOrderForm({ onCreated }: CreateOrderFormProps): JSX.Element {
  throw new Error('TODO(reto): CreateOrderForm');
}

export default CreateOrderForm;

// === ARCHIVO: client/src/features/orders/OrdersPanel.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  computeItemsTotalCents,
  DEFAULT_PAGE_SIZE,
  isValidOrderStatus,
  ORDER_STATUSES,
  type Order,
  type OrderItem,
  type OrderStatus,
  type UpdateOrderInput,
} from '../../models/order';
import { createOrdersApi, type OrdersApi } from '../../services/orders-api';
import { DeleteOrderButton } from './DeleteOrderButton';

interface EditableItem {
  productId: string;
  quantity: string;
  unitPriceCents: string;
}

interface OrderDraft {
  customerName: string;
  status: OrderStatus;
  items: EditableItem[];
}

const API_BASE_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3000';
const ordersApi: OrdersApi = createOrdersApi(API_BASE_URL);

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }
  }
  return fallback;
}

function isConflictError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }
  if ('isConflict' in error && (error as { isConflict?: unknown }).isConflict === true) {
    return true;
  }
  return 'status' in error && (error as { status?: unknown }).status === 409;
}

function toDraft(order: Order): OrderDraft {
  return {
    customerName: order.customerName,
    status: order.status,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: String(item.quantity),
      unitPriceCents: String(item.unitPriceCents),
    })),
  };
}

function normalizeEditableItems(items: EditableItem[]): { items: OrderItem[]; error?: string } {
  if (items.length === 0) {
    return { items: [], error: 'La orden debe conservar al menos un item.' };
  }

  const normalized: OrderItem[] = [];
  for (const [index, item] of items.entries()) {
    const productId = item.productId.trim();
    const quantity = Number(item.quantity);
    const unitPriceCents = Number(item.unitPriceCents);

    if (!productId || item.quantity.trim().length === 0 || item.unitPriceCents.trim().length === 0) {
      return { items: [], error: `Completa todos los datos del item ${index + 1}.` };
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return {
        items: [],
        error: `La cantidad del item ${index + 1} debe ser un entero mayor o igual que 1.`,
      };
    }
    if (!Number.isInteger(unitPriceCents) || unitPriceCents < 0) {
      return {
        items: [],
        error: `El precio del item ${index + 1} debe ser un entero en centavos mayor o igual que 0.`,
      };
    }
    normalized.push({ productId, quantity, unitPriceCents });
  }

  return { items: normalized };
}

function formatCents(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 2,
  }).format(value / 100);
}

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('es-CO');
}

export function OrdersPanel(): JSX.Element {
  throw new Error('TODO(reto): OrdersPanel');
}

export default OrdersPanel;

// === ARCHIVO: client/src/features/orders/DeleteOrderButton.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useState } from 'react';
import { createOrdersApi, type OrdersApi } from '../../services/orders-api';

export interface DeleteOrderButtonProps {
  orderId: string;
  onDeleted?: (id: string) => void;
}

const API_BASE_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3000';
const ordersApi: OrdersApi = createOrdersApi(API_BASE_URL);

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }
  }
  return fallback;
}

export function DeleteOrderButton({
  orderId,
  onDeleted,
}: DeleteOrderButtonProps): JSX.Element {
  throw new Error('TODO(reto): DeleteOrderButton');
}

export default DeleteOrderButton;

// === ARCHIVO: client/src/app/App.tsx ===
import { OrdersPanel } from '../features/orders/OrdersPanel';
import '../styles.css';

/**
 * Compone el marco accesible de la aplicación y delega en OrdersPanel
 * todo el flujo de consulta, creación, edición y eliminación de órdenes.
 */
export function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#orders-workspace">
        Saltar al panel de órdenes
      </a>

      <header className="app-header">
        <div className="app-header__inner">
          <p className="app-header__eyebrow">Operaciones</p>
          <h1>Gestión de órdenes</h1>
          <p className="app-header__description">
            Registra pedidos, consulta su detalle y mantén actualizado su estado
            desde un solo lugar.
          </p>
        </div>
      </header>

      <main
        className="app-main"
        id="orders-workspace"
        tabIndex={-1}
        aria-label="Espacio de trabajo de órdenes"
      >
        <OrdersPanel />
      </main>

      <footer className="app-footer">
        <p>
          Los importes se conservan en centavos y solo se formatean para su
          presentación.
        </p>
      </footer>
    </div>
  );
}

export default App;

// === ARCHIVO: client/src/styles.css ===
:root {
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  color: #172033;
  background: #f4f6fa;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --color-surface: #ffffff;
  --color-border: #d9dfeb;
  --color-muted: #5d687c;
  --color-primary: #3157c8;
  --color-primary-hover: #2444a5;
  --color-danger: #b42318;
  --color-danger-hover: #8f1d14;
  --color-success: #18794e;
  --color-warning: #935f07;
  --shadow-card: 0 0.75rem 2rem rgba(23, 32, 51, 0.07);
  --radius-card: 1rem;
  --radius-control: 0.625rem;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  min-width: 320px;
  min-height: 100%;
  background: #f4f6fa;
}

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled,
input:disabled,
select:disabled,
textarea:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1,
h2,
h3 {
  color: #101828;
  line-height: 1.2;
}

.skip-link {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 100;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-control);
  color: #ffffff;
  background: #172033;
  transform: translateY(-180%);
}

.skip-link:focus {
  transform: translateY(0);
}

.app-shell {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.app-header {
  padding: 3rem max(1.25rem, calc((100% - 76rem) / 2)) 4.5rem;
  color: #ffffff;
  background:
    radial-gradient(circle at 85% 10%, rgba(126, 157, 255, 0.4), transparent 32%),
    linear-gradient(135deg, #172554 0%, #3157c8 100%);
}

.app-header__inner {
  width: 100%;
  max-width: 76rem;
  margin: 0 auto;
}

.app-header__eyebrow {
  margin-bottom: 0.75rem;
  color: #cdd8ff;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.app-header h1 {
  margin-bottom: 0.75rem;
  color: #ffffff;
  font-size: clamp(2rem, 5vw, 3.25rem);
  letter-spacing: -0.035em;
}

.app-header__description {
  max-width: 42rem;
  margin-bottom: 0;
  color: #e3e9ff;
  font-size: 1.05rem;
  line-height: 1.7;
}

.app-main {
  width: min(100% - 2.5rem, 76rem);
  margin: -2.25rem auto 0;
  flex: 1;
}

.app-main:focus {
  outline: none;
}

.app-footer {
  padding: 2.5rem 1.25rem 1.5rem;
  color: var(--color-muted);
  font-size: 0.875rem;
  text-align: center;
}

.app-footer p {
  margin-bottom: 0;
}

.orders-panel {
  display: grid;
  gap: 1.5rem;
  min-width: 0;
}

.orders-panel__header,
.panel-header,
.section-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.orders-panel__header h2,
.panel-header h2,
.section-header h2 {
  margin-bottom: 0.35rem;
  font-size: 1.4rem;
}

.orders-layout,
.orders-workspace {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(20rem, 0.95fr);
  gap: 1.5rem;
  align-items: start;
}

.create-order-form,
.order-form,
.order-editor,
.order-detail,
.orders-list-section {
  min-width: 0;
  padding: 1.5rem;
  border: 1px solid rgba(217, 223, 235, 0.9);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.create-order-form,
.order-form,
.order-editor {
  display: grid;
  gap: 1.25rem;
}

.form-grid,
.order-form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.form-field,
.form-group,
.field {
  display: grid;
  gap: 0.45rem;
  min-width: 0;
}

.form-field--full,
.field--full {
  grid-column: 1 / -1;
}

label,
.field-label {
  color: #344054;
  font-size: 0.875rem;
  font-weight: 650;
}

input,
select,
textarea {
  width: 100%;
  min-height: 2.75rem;
  padding: 0.7rem 0.8rem;
  border: 1px solid #b8c2d4;
  border-radius: var(--radius-control);
  color: #172033;
  background: #ffffff;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

textarea {
  min-height: 6rem;
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(49, 87, 200, 0.18);
}

input[aria-invalid="true"],
select[aria-invalid="true"],
textarea[aria-invalid="true"] {
  border-color: var(--color-danger);
}

input[type="checkbox"],
input[type="radio"] {
  width: 1.1rem;
  min-height: 1.1rem;
  margin: 0;
}

.field-hint,
.form-hint {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.8rem;
}

.field-error,
.error-message {
  margin: 0;
  color: var(--color-danger);
  font-size: 0.825rem;
}

.items-editor,
.order-items,
.items-fieldset {
  display: grid;
  gap: 0.85rem;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.items-editor legend,
.order-items legend,
.items-fieldset legend {
  margin-bottom: 0.75rem;
  padding: 0;
  font-weight: 700;
}

.item-row,
.order-item-row {
  display: grid;
  grid-template-columns: minmax(8rem, 1.5fr) minmax(5rem, 0.55fr) minmax(7rem, 0.8fr) auto;
  gap: 0.75rem;
  align-items: end;
  padding: 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background: #f9fafc;
}

.form-actions,
.order-actions,
.delete-confirmation__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.button,
.btn,
.form-actions button,
.order-actions button,
.pagination button,
.delete-confirmation button {
  display: inline-flex;
  min-height: 2.65rem;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.65rem 1rem;
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  font-weight: 650;
  line-height: 1.2;
  text-decoration: none;
  transition:
    background-color 150ms ease,
    border-color 150ms ease,
    transform 150ms ease;
}

.button:focus-visible,
.btn:focus-visible,
button:focus-visible,
a:focus-visible {
  outline: 3px solid rgba(49, 87, 200, 0.35);
  outline-offset: 2px;
}

.button--primary,
.button-primary,
.btn-primary,
button[type="submit"] {
  color: #ffffff;
  background: var(--color-primary);
}

.button--primary:hover:not(:disabled),
.button-primary:hover:not(:disabled),
.btn-primary:hover:not(:disabled),
button[type="submit"]:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.button--secondary,
.button-secondary,
.btn-secondary {
  border-color: #b8c2d4;
  color: #344054;
  background: #ffffff;
}

.button--secondary:hover:not(:disabled),
.button-secondary:hover:not(:disabled),
.btn-secondary:hover:not(:disabled) {
  background: #f2f4f8;
}

.button--danger,
.button-danger,
.btn-danger,
.danger-button,
.delete-button {
  color: #ffffff;
  background: var(--color-danger);
}

.button--danger:hover:not(:disabled),
.button-danger:hover:not(:disabled),
.btn-danger:hover:not(:disabled),
.danger-button:hover:not(:disabled),
.delete-button:hover:not(:disabled) {
  background: var(--color-danger-hover);
}

.button--ghost,
.button-link {
  border-color: transparent;
  color: var(--color-primary);
  background: transparent;
}

.orders-list,
.order-list {
  display: grid;
  gap: 0.85rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.order-card,
.order-list-item {
  min-width: 0;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background: #ffffff;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.order-card:hover,
.order-list-item:hover {
  border-color: #9eacd3;
}

.order-card--selected,
.order-card[aria-current="true"],
.order-list-item--selected {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(49, 87, 200, 0.12);
}

.order-card__header,
.order-summary,
.order-detail__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.order-card__header h3,
.order-summary h3 {
  margin-bottom: 0.25rem;
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.order-card__meta,
.order-meta,
.order-summary p {
  margin-bottom: 0;
  color: var(--color-muted);
  font-size: 0.85rem;
  line-height: 1.5;
}

.status-badge,
.order-status,
.status {
  display: inline-flex;
  flex: none;
  align-items: center;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 750;
  letter-spacing: 0.035em;
  text-transform: uppercase;
}

.status-badge--pending,
.status-pending,
[data-status="PENDING"] {
  color: #854a0e;
  background: #fef0c7;
}

.status-badge--confirmed,
.status-confirmed,
[data-status="CONFIRMED"] {
  color: #067647;
  background: #dcfae6;
}

.status-badge--cancelled,
.status-cancelled,
[data-status="CANCELLED"] {
  color: #b42318;
  background: #fee4e2;
}

.order-total,
.total {
  color: #101828;
  font-weight: 750;
  white-space: nowrap;
}

.alert,
.feedback,
.form-message,
.notice {
  margin: 0;
  padding: 0.8rem 0.9rem;
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  line-height: 1.5;
}

.alert--error,
.alert-error,
.feedback--error,
.error-banner,
[role="alert"] {
  border-color: #fecdca;
  color: #912018;
  background: #fef3f2;
}

.alert--success,
.alert-success,
.feedback--success,
[role="status"] {
  border-color: #abefc6;
  color: #067647;
  background: #ecfdf3;
}

.empty-state,
.loading-state,
.error-state {
  padding: 2rem 1rem;
  color: var(--color-muted);
  text-align: center;
}

.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1rem;
}

.delete-confirmation,
.confirm-dialog,
[role="dialog"] {
  display: grid;
  gap: 0.85rem;
  padding: 1rem;
  border: 1px solid #fecdca;
  border-radius: var(--radius-control);
  background: #fff8f7;
}

.delete-confirmation p,
.confirm-dialog p {
  margin-bottom: 0;
}

.sr-only,
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 900px) {
  .orders-layout,
  .orders-workspace {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .app-header {
    padding: 2.25rem 1.25rem 4rem;
  }

  .app-main {
    width: min(100% - 1.5rem, 76rem);
  }

  .create-order-form,
  .order-form,
  .order-editor,
  .order-detail,
  .orders-list-section {
    padding: 1rem;
  }

  .form-grid,
  .order-form__grid,
  .item-row,
  .order-item-row {
    grid-template-columns: 1fr;
  }

  .orders-panel__header,
  .panel-header,
  .section-header,
  .order-card__header,
  .order-summary,
  .order-detail__header {
    flex-direction: column;
  }

  .form-actions,
  .order-actions,
  .delete-confirmation__actions {
    align-items: stretch;
    flex-direction: column-reverse;
  }

  .form-actions button,
  .order-actions button,
  .delete-confirmation button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}

// === ARCHIVO: client/src/features/orders/orders-components.test.tsx ===
// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';

import { cleanup, screen, waitFor, within } from '@testing-library/react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Order } from '../../models/order';
import { OrdersApiError } from '../../services/orders-api';
import { CreateOrderForm } from './CreateOrderForm';
import { DeleteOrderButton } from './DeleteOrderButton';
import { OrdersPanel } from './OrdersPanel';

// El doble reemplaza el puerto HTTP: ninguna prueba necesita red, AWS ni credenciales.
const apiDouble = vi.hoisted(() => ({
  createOrder: vi.fn(),
  listOrders: vi.fn(),
  getOrder: vi.fn(),
  updateOrder: vi.fn(),
  deleteOrder: vi.fn(),
}));

vi.mock('../../services/orders-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../services/orders-api')>();

  return {
    ...actual,
    createOrdersApi: () => apiDouble,
    ordersApi: apiDouble,
    default: apiDouble,
  };
});

type UserSession = ReturnType<typeof userEvent.setup>;

function makeOrder(overrides: Partial<Order> = {}): Order {
  return {
    orderId: 'order-1',
    customerName: 'Ada Lovelace',
    items: [{ productId: 'sku-1', quantity: 2, unitPriceCents: 1250 }],
    status: 'PENDING',
    totalCents: 2500,
    version: 3,
    createdAt: '2026-01-10T10:00:00.000Z',
    updatedAt: '2026-01-10T10:00:00.000Z',
    ...overrides,
  };
}

function buttonLabel(button: HTMLElement): string {
  return `${button.getAttribute('aria-label') ?? ''} ${button.textContent ?? ''}`.trim();
}

function findButtonByLabel(pattern: RegExp): HTMLElement | undefined {
  return screen.queryAllByRole('button').find((button) => pattern.test(buttonLabel(button)));
}

async function replaceInput(
  user: UserSession,
  input: HTMLElement,
  value: string,
): Promise<void> {
  await user.clear(input);
  await user.type(input, value);
}

async function fillValidOrderForm(user: UserSession): Promise<void> {
  await user.type(screen.getByLabelText(/^nombre del cliente/i), 'Ada Lovelace');
  await user.type(screen.getByLabelText(/^producto|^id del producto/i), 'sku-1');

  const quantity = screen.getByLabelText(/^cantidad/i);
  await user.clear(quantity);
  await user.type(quantity, '2');

  await user.type(screen.getByLabelText(/^precio/i), '1250');
}

function orderSubmitButton(): HTMLElement {
  const button = findButtonByLabel(/crear|registrar|enviar|agregar orden|guardar orden/i);

  if (!button) {
    throw new Error('No se encontró el botón para crear la orden.');
  }

  return button;
}

async function waitForOrderReference(): Promise<void> {
  await waitFor(() => {
    expect(screen.queryAllByText(/order-1|Ada Lovelace/i).length).toBeGreaterThan(0);
  });
}

async function openOrderDetail(user: UserSession): Promise<void> {
  let button =
    findButtonByLabel(/ver detalle|consultar|detalle|ver orden/i) ??
    findButtonByLabel(/editar/i);

  if (!button) {
    const reference = screen.queryAllByText(/order-1|Ada Lovelace/i)[0];
    const container = reference?.closest('li, tr, article');
    button = container
      ? within(container as HTMLElement).queryAllByRole('button')[0]
      : undefined;
  }

  if (!button) {
    throw new Error('No se encontró una acción para abrir el detalle de la orden.');
  }

  await user.click(button);
}

async function editableCustomerInput(user: UserSession): Promise<HTMLInputElement> {
  let input = screen.queryByDisplayValue('Ada Lovelace') as HTMLInputElement | null;

  if (!input) {
    const editButton = findButtonByLabel(/editar/i);
    if (editButton) {
      await user.click(editButton);
    }
    input = (await screen.findByDisplayValue('Ada Lovelace')) as HTMLInputElement;
  }

  if (input.readOnly || input.disabled) {
    const editButton = findButtonByLabel(/editar/i);
    if (!editButton) {
      throw new Error('El detalle no ofrece una acción para habilitar la edición.');
    }
    await user.click(editButton);
    input = (await screen.findByDisplayValue('Ada Lovelace')) as HTMLInputElement;
  }

  return input;
}

function saveOrderButton(): HTMLElement {
  const button =
    findButtonByLabel(/guardar cambios|guardar orden/i) ??
    findButtonByLabel(/actualizar orden/i) ??
    findButtonByLabel(/^\s*guardar\s*$/i) ??
    findButtonByLabel(/^\s*actualizar\s*$/i);

  if (!button) {
    throw new Error('No se encontró el botón para guardar la orden.');
  }

  return button;
}

async function confirmDeletionButton(): Promise<HTMLElement> {
  await waitFor(() => {
    expect(findButtonByLabel(/cancelar|volver/i)).toBeTruthy();
  });

  const buttons = screen.queryAllByRole('button');
  const explicit = buttons.find((button) =>
    /confirmar|aceptar|eliminar definitivamente/i.test(buttonLabel(button)),
  );

  if (explicit) {
    return explicit;
  }

  const candidates = buttons.filter(
    (button) => !/cancelar|volver/i.test(buttonLabel(button)),
  );
  const confirmation = candidates[candidates.length - 1];

  if (!confirmation) {
    throw new Error('No se encontró la confirmación de eliminación.');
  }

  return confirmation;
}

describe('CreateOrderForm', () => {
  it('valida el envío, normaliza los ítems y notifica la orden creada', async () => {
    const createdOrder = makeOrder();
    const onCreated = vi.fn();
    const user = userEvent.setup();
    apiDouble.createOrder.mockResolvedValue(createdOrder);

    render(<CreateOrderForm onCreated={onCreated} />);

    await user.click(orderSubmitButton());
    expect(apiDouble.createOrder).not.toHaveBeenCalled();

    await fillValidOrderForm(user);
    await user.click(orderSubmitButton());

    await waitFor(() => {
      expect(apiDouble.createOrder).toHaveBeenCalledTimes(1);
    });

    expect(apiDouble.createOrder).toHaveBeenCalledWith({
      customerName: 'Ada Lovelace',
      items: [{ productId: 'sku-1', quantity: 2, unitPriceCents: 1250 }],
    });

    await waitFor(() => {
      expect(onCreated).toHaveBeenCalledWith(createdOrder);
    });
  });

  it('conserva los datos capturados cuando la API rechaza la creación', async () => {
    const user = userEvent.setup();
    apiDouble.createOrder.mockRejectedValue(
      new Error('El servidor rechazó la orden por datos inconsistentes.'),
    );

    render(<CreateOrderForm />);

    await fillValidOrderForm(user);
    await user.click(orderSubmitButton());

    expect(
      await screen.findByText(/servidor rechazó la orden/i),
    ).toBeTruthy();

    expect(screen.getByLabelText(/^nombre del cliente/i)).toHaveValue('Ada Lovelace');
    expect(screen.getByLabelText(/^producto|^id del producto/i)).toHaveValue('sku-1');
    expect((screen.getByLabelText(/^cantidad/i) as HTMLInputElement).value).toBe('2');
    expect((screen.getByLabelText(/^precio/i) as HTMLInputElement).value).toBe('1250');
    expect(orderSubmitButton()).toBeEnabled();
  });
});

describe('OrdersPanel', () => {
  it('carga y representa las órdenes devueltas por la API', async () => {
    apiDouble.listOrders.mockResolvedValue({ items: [makeOrder()] });

    render(<OrdersPanel />);

    await waitForOrderReference();
    expect(apiDouble.listOrders).toHaveBeenCalled();
  });

  it('representa el estado vacío sin inventar órdenes', async () => {
    apiDouble.listOrders.mockResolvedValue({ items: [] });

    render(<OrdersPanel />);

    expect(
      await screen.findByText(
        /no hay|no se encontraron|sin órdenes|aún no|vacío|0 órdenes/i,
      ),
    ).toBeTruthy();
  });

  it('carga el detalle y guarda la edición enviando la versión vigente', async () => {
    const original = makeOrder();
    const updated = makeOrder({
      customerName: 'Ada Byron',
      version: 4,
      updatedAt: '2026-01-10T11:00:00.000Z',
    });
    const user = userEvent.setup();

    apiDouble.listOrders
      .mockResolvedValueOnce({ items: [original] })
      .mockResolvedValue({ items: [updated] });
    apiDouble.getOrder
      .mockResolvedValueOnce(original)
      .mockResolvedValue(updated);
    apiDouble.updateOrder.mockResolvedValue(updated);

    render(<OrdersPanel />);

    await waitForOrderReference();
    await openOrderDetail(user);

    const customerInput = await editableCustomerInput(user);
    await replaceInput(user, customerInput, 'Ada Byron');
    await user.click(saveOrderButton());

    await waitFor(() => {
      expect(apiDouble.updateOrder).toHaveBeenCalledTimes(1);
    });

    expect(apiDouble.updateOrder).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        customerName: 'Ada Byron',
        version: 3,
      }),
    );

    await waitFor(() => {
      const editedValue = screen.queryByDisplayValue('Ada Byron');
      const visibleValue = screen.queryByText('Ada Byron');
      expect(editedValue ?? visibleValue).toBeTruthy();
    });
  });

  it('mantiene la edición local y explica el conflicto de versión', async () => {
    const original = makeOrder();
    const user = userEvent.setup();

    apiDouble.listOrders.mockResolvedValue({ items: [original] });
    apiDouble.getOrder.mockResolvedValue(original);
    apiDouble.updateOrder.mockRejectedValue(
      new OrdersApiError('La orden cambió en otra sesión; recarga el detalle.', 409),
    );

    render(<OrdersPanel />);

    await waitForOrderReference();
    await openOrderDetail(user);

    const customerInput = await editableCustomerInput(user);
    await replaceInput(user, customerInput, 'Nombre local sin perder');
    await user.click(saveOrderButton());

    expect(
      await screen.findByText(/cambió|conflicto|recarga|modificad/i),
    ).toBeTruthy();

    expect(apiDouble.updateOrder).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        customerName: 'Nombre local sin perder',
        version: 3,
      }),
    );
    expect(screen.getByDisplayValue('Nombre local sin perder')).toBeTruthy();
  });
});

describe('DeleteOrderButton', () => {
  it('no elimina al cancelar y solo notifica después de confirmar un borrado exitoso', async () => {
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    apiDouble.deleteOrder.mockResolvedValue(undefined);

    render(<DeleteOrderButton orderId="order-1" onDeleted={onDeleted} />);

    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    expect(apiDouble.deleteOrder).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /cancelar|volver/i }));
    expect(apiDouble.deleteOrder).not.toHaveBeenCalled();
    expect(onDeleted).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    await user.click(await confirmDeletionButton());

    await waitFor(() => {
      expect(apiDouble.deleteOrder).toHaveBeenCalledWith('order-1');
    });
    await waitFor(() => {
      expect(onDeleted).toHaveBeenCalledWith('order-1');
    });
  });

  it('mantiene visible el estado y no notifica el borrado cuando la API falla', async () => {
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    apiDouble.deleteOrder.mockRejectedValue(
      new Error('No se pudo eliminar la orden en el servidor.'),
    );

    render(<DeleteOrderButton orderId="order-1" onDeleted={onDeleted} />);

    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    await user.click(await confirmDeletionButton());

    expect(
      await screen.findByText(/no se pudo eliminar la orden/i),
    ).toBeTruthy();
    expect(apiDouble.deleteOrder).toHaveBeenCalledWith('order-1');
    expect(onDeleted).not.toHaveBeenCalled();
    expect(screen.queryAllByRole('button').length).toBeGreaterThan(0);
  });
});

beforeEach(() => {
  Object.values(apiDouble).forEach((mock) => mock.mockReset());
});

afterEach(() => {
  cleanup();
});

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/modules/orders-table/main.tf ===
locals {
  created_at_index_name = "entityType-createdAt-index"

  resource_tags = merge(
    var.tags,
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
      Component   = "orders-table"
    }
  )
}

resource "aws_dynamodb_table" "orders" {
  name                        = var.table_name
  billing_mode                = "PAY_PER_REQUEST"
  hash_key                    = "orderId"
  table_class                 = "STANDARD"
  deletion_protection_enabled = var.enable_deletion_protection

  attribute {
    name = "orderId"
    type = "S"
  }

  attribute {
    name = "entityType"
    type = "S"
  }

  attribute {
    name = "createdAt"
    type = "S"
  }

  global_secondary_index {
    name            = local.created_at_index_name
    hash_key        = "entityType"
    range_key       = "createdAt"
    projection_type = "ALL"
  }

  point_in_time_recovery {
    enabled = var.enable_point_in_time_recovery
  }

  server_side_encryption {
    enabled     = true
    kms_key_arn = var.kms_key_arn
  }

  tags = local.resource_tags
}

// === ARCHIVO: infra/modules/orders-table/variables.tf ===
variable "project_name" {
  description = "Nombre lógico del proyecto; se usa en las etiquetas obligatorias y en el nombre de la política IAM."
  type        = string

  validation {
    condition     = length(trimspace(var.project_name)) >= 3
    error_message = "project_name debe tener al menos tres caracteres no vacíos."
  }
}

variable "environment" {
  description = "Entorno de despliegue de la tabla, por ejemplo dev, staging o prod."
  type        = string

  validation {
    condition     = contains(["dev", "test", "staging", "prod"], var.environment)
    error_message = "environment debe ser uno de: dev, test, staging o prod."
  }
}

variable "table_name" {
  description = "Nombre físico de la tabla de órdenes. Debe ser único dentro de la cuenta y región de AWS."
  type        = string

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name solo admite letras, números, guiones, guiones bajos y puntos, con longitud entre 3 y 255."
  }
}

variable "enable_deletion_protection" {
  description = "Protege la tabla contra borrados accidentales. Se recomienda true fuera del entorno de desarrollo."
  type        = bool
  default     = false
}

variable "enable_point_in_time_recovery" {
  description = "Habilita la recuperación a un punto en el tiempo para restaurar la tabla ante escrituras erróneas."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente. Si es null, DynamoDB usa el cifrado administrado por AWS."
  type        = string
  default     = null

  validation {
    condition     = var.kms_key_arn == null ? true : can(regex("^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key/.+", var.kms_key_arn))
    error_message = "kms_key_arn debe ser null o un ARN válido de una clave KMS."
  }
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con Project, Environment, ManagedBy y Component."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-table/iam.tf ===
data "aws_iam_policy_document" "orders_table_access" {
  statement {
    sid    = "OrdersTableCrud"
    effect = "Allow"

    actions = [
      "dynamodb:BatchGetItem",
      "dynamodb:BatchWriteItem",
      "dynamodb:ConditionCheckItem",
      "dynamodb:DeleteItem",
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:Query",
      "dynamodb:Scan",
      "dynamodb:UpdateItem"
    ]

    resources = [aws_dynamodb_table.orders.arn]
  }

  statement {
    sid    = "OrdersCreatedAtIndexQuery"
    effect = "Allow"

    actions = [
      "dynamodb:Query"
    ]

    resources = [
      "${aws_dynamodb_table.orders.arn}/index/${local.created_at_index_name}"
    ]
  }

  statement {
    sid    = "OrdersTableMetadata"
    effect = "Allow"

    actions = [
      "dynamodb:DescribeContinuousBackups",
      "dynamodb:DescribeTable",
      "dynamodb:DescribeTimeToLive"
    ]

    resources = [aws_dynamodb_table.orders.arn]
  }

  dynamic "statement" {
    for_each = var.kms_key_arn == null ? [] : [var.kms_key_arn]

    content {
      sid    = "OrdersTableKmsAccess"
      effect = "Allow"

      actions = [
        "kms:Decrypt",
        "kms:DescribeKey",
        "kms:Encrypt",
        "kms:GenerateDataKey"
      ]

      resources = [statement.value]
    }
  }
}

resource "aws_iam_policy" "orders_table_access" {
  name        = "${var.project_name}-${var.environment}-orders-table-access"
  path        = "/service/"
  description = "Acceso de mínimo privilegio para operaciones CRUD sobre la tabla de órdenes y su índice por fecha de creación."
  policy      = data.aws_iam_policy_document.orders_table_access.json

  tags = local.resource_tags
}

// === ARCHIVO: infra/modules/orders-table/outputs.tf ===
output "table_name" {
  description = "Nombre físico de la tabla de órdenes creada por el módulo."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla de órdenes, útil para integraciones IAM y observabilidad."
  value       = aws_dynamodb_table.orders.arn
}

output "created_at_index_name" {
  description = "Nombre del índice secundario que ordena las órdenes por entityType y createdAt."
  value       = local.created_at_index_name
}

output "access_policy_arn" {
  description = "ARN de la política IAM asociable al rol de ejecución del backend."
  value       = aws_iam_policy.orders_table_access.arn
}

output "access_policy_name" {
  description = "Nombre de la política IAM de acceso a la tabla de órdenes."
  value       = aws_iam_policy.orders_table_access.name
}

output "access_policy_json" {
  description = "Documento JSON de la política, expuesto para auditoría y pruebas de mínimo privilegio."
  value       = data.aws_iam_policy_document.orders_table_access.json
}

output "orders_table_name" {
  description = "Alias orientado a la variable de entorno ORDERS_TABLE_NAME del servicio de órdenes."
  value       = aws_dynamodb_table.orders.name
}

output "orders_created_at_index" {
  description = "Alias orientado a la variable de entorno ORDERS_CREATED_AT_INDEX del servicio de órdenes."
  value       = local.created_at_index_name
}

output "orders_access_policy_arn" {
  description = "Alias de la política IAM que debe asociarse al rol del servicio, nunca mediante access keys."
  value       = aws_iam_policy.orders_table_access.arn
}

// === ARCHIVO: infra/variables.tf ===
variable "project_name" {
  description = "Nombre del proyecto usado para etiquetar todos los recursos y nombrar la política IAM."
  type        = string
  default     = "orders-app"

  validation {
    condition     = length(trimspace(var.project_name)) >= 3
    error_message = "project_name debe tener al menos tres caracteres no vacíos."
  }
}

variable "environment" {
  description = "Entorno que se está aprovisionando; controla etiquetas y valores recomendados de protección."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "test", "staging", "prod"], var.environment)
    error_message = "environment debe ser uno de: dev, test, staging o prod."
  }
}

variable "aws_region" {
  description = "Región AWS objetivo del entorno. El provider base usa us-east-1 y la autenticación sigue la cadena estándar de AWS."
  type        = string
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-gov)?-[a-z]+-[0-9]$", var.aws_region))
    error_message = "aws_region debe tener el formato de una región AWS válida."
  }
}

variable "orders_table_name" {
  description = "Nombre físico de la tabla de órdenes que consumirá el backend."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.orders_table_name))
    error_message = "orders_table_name solo admite letras, números, guiones, guiones bajos y puntos, con longitud entre 3 y 255."
  }
}

variable "enable_deletion_protection" {
  description = "Activa la protección contra borrado de la tabla. Debe permanecer en false solo para laboratorios efímeros."
  type        = bool
  default     = false
}

variable "enable_point_in_time_recovery" {
  description = "Controla la recuperación a un punto en el tiempo de la tabla de órdenes."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "Clave KMS opcional para cifrar la tabla con una clave administrada por el cliente."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales de costo y ownership que se propagan al módulo de la tabla."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Valores del entorno de desarrollo para la tabla de órdenes.
# Se aplican desde infra/ con:
# terraform plan -var-file=environments/dev/terraform.tfvars

project_name = "orders-app"
environment  = "dev"
aws_region   = "us-east-1"

# Nombre físico de la tabla que el backend recibirá mediante ORDERS_TABLE_NAME.
orders_table_name = "orders-dev"

# En desarrollo se permite destruir el laboratorio sin pasos manuales adicionales.
# En staging y producción este valor debe cambiarse a true.
enable_deletion_protection = false

# Se mantiene la recuperación a un punto en el tiempo incluso en desarrollo
# para practicar restauraciones sin cambiar la configuración del módulo.
enable_point_in_time_recovery = true

# Sin clave administrada por el cliente: DynamoDB mantiene el cifrado en reposo
# con una clave administrada por AWS. Para auditoría avanzada se puede indicar
# el ARN de una clave KMS existente, sin escribir secretos en este archivo.
kms_key_arn = null

# Etiquetas adicionales de ownership y costo. El módulo agrega de forma
# obligatoria Project, Environment, ManagedBy y Component.
tags = {
  Owner              = "equipo-ordenes"
  CostCenter         = "CC-ORDENES-001"
  DataClassification = "internal"
  Purpose            = "laboratorio-crud-dynamodb"
}

// === ARCHIVO: infra/terraform.tfvars.example ===
# Valores de ejemplo para la configuración raíz de Terraform.
# Copia este archivo a terraform.tfvars para un despliegue local o usa
# environments/dev/terraform.tfvars como punto de partida por entorno.
# No versiones terraform.tfvars si contiene datos sensibles del entorno.

project_name = "orders-app"
environment  = "dev"
aws_region   = "us-east-1"

# Nombre físico de la tabla. Debe ser único en la cuenta y región de AWS.
orders_table_name = "orders"

# En desarrollo se permite destruir la tabla para iterar rápido.
# En staging y producción se recomienda true para evitar borrados accidentales.
enable_deletion_protection = false

# Habilita point-in-time recovery para restaurar la tabla ante escrituras erróneas.
enable_point_in_time_recovery = true

# null mantiene el cifrado administrado por AWS. Para una clave administrada
# por el cliente, reemplaza null por el ARN completo de una clave KMS existente.
kms_key_arn = null
# kms_key_arn = "arn:aws:kms:us-east-1:123456789012:key/00000000-0000-0000-0000-000000000000"

# Etiquetas adicionales. El módulo agrega Project, Environment, ManagedBy y Component.
tags = {
  Owner      = "platform-team"
  CostCenter = "training"
}

// === ARCHIVO: infra/README.md ===
# Infraestructura de órdenes en DynamoDB

Esta configuración de Terraform crea la tabla de órdenes y una política IAM de mínimo privilegio que puede asociarse al rol de ejecución del backend. No crea usuarios, access keys, buckets de frontend ni recursos de cómputo.

## Estructura

    main.tf                         Configuración raíz e instancia del módulo
    variables.tf                    Entradas de la configuración raíz
    outputs.tf                      Salidas expuestas por la raíz
    providers.tf                    Provider AWS sin credenciales embebidas
    versions.tf                     Versiones de Terraform y del provider
    terraform.tfvars.example        Valores de ejemplo, sin datos reales
    environments/dev/               Valores del entorno de desarrollo
    modules/orders-table/           Tabla, índice y política IAM reutilizables

El módulo encapsula los recursos para que la configuración raíz solo defina nombres, entorno y opciones operativas. La tabla usa capacidad bajo demanda, por lo que no requiere aprovisionar lecturas ni escrituras.

## Requisitos y credenciales

- Terraform 1.9 o superior dentro del rango declarado en versions.tf.
- Provider hashicorp/aws fijado en 5.100.0.
- Credenciales resueltas por la cadena estándar de AWS: variables de entorno, perfil compartido, AWS SSO o rol de la instancia.
- Permisos para administrar la tabla DynamoDB y crear la política IAM. Si se configura una clave KMS administrada por el cliente, también se requieren permisos de uso sobre esa clave.

No se deben escribir access keys ni secretos en providers.tf, en los archivos tfvars versionados o en el estado. Mantén aws_region alineada con la región efectiva del provider; el valor por defecto es us-east-1.

## Uso

Para preparar un archivo local de variables:

    cp terraform.tfvars.example terraform.tfvars

Para usar la configuración del entorno de desarrollo, sin copiar el ejemplo:

    terraform init
    terraform fmt -check
    terraform validate
    terraform plan -var-file="environments/dev/terraform.tfvars"
    terraform apply -var-file="environments/dev/terraform.tfvars"

Revisa siempre el plan antes de aplicar. Para otro entorno, crea su archivo tfvars fuera del control de versiones cuando contenga valores sensibles y ejecuta el plan con ese archivo. Antes de destruir, verifica el workspace, la cuenta y la región; deletion protection puede impedir el borrado aunque el plan sea correcto.

Se recomienda configurar un backend remoto con cifrado y bloqueo de estado para trabajo en equipo. El estado puede contener metadatos de la infraestructura y no debe publicarse.

## Entradas de la raíz

project_name identifica el proyecto y participa en etiquetas y nombres lógicos. environment acepta dev, test, staging o prod. orders_table_name define el nombre físico de la tabla. enable_deletion_protection controla la protección contra borrado y enable_point_in_time_recovery controla la recuperación a un punto en el tiempo. kms_key_arn es opcional: con null se usa el cifrado administrado por AWS. tags agrega etiquetas sin reemplazar las obligatorias.

La raíz entrega estos valores a la instancia del módulo. Los nombres de las variables del módulo son project_name, environment, table_name, enable_deletion_protection, enable_point_in_time_recovery, kms_key_arn y tags. Las tres primeras son obligatorias al consumir el módulo de forma independiente.

## Modelo de la tabla

- Clave de partición: orderId, de tipo string.
- Atributo entityType: string, usado para separar órdenes de otros tipos de entidad si se comparte el modelo de acceso.
- Atributo createdAt: string, con valores ordenables de forma consistente, preferiblemente ISO-8601 en UTC.
- Índice secundario global: entityType-createdAt-index.
- Claves del índice: entityType como hash key y createdAt como range key.
- Proyección del índice: ALL.
- Cifrado del lado del servidor y point-in-time recovery habilitados según la configuración.

La consulta por clave usa orderId. El historial ordenado por fecha debe consultar el índice con entityType y una condición sobre createdAt; no debe reemplazar esa consulta por un Scan.

## Salidas

El módulo publica table_name, table_arn, created_at_index_name, access_policy_arn, access_policy_name y access_policy_json. También publica tres alias orientados a la integración: orders_table_name, orders_created_at_index y orders_access_policy_arn.

La configuración raíz expone las salidas necesarias para el backend. Después de aplicar, ejecuta:

    terraform output

Usa la salida que contiene el nombre de la tabla para configurar ORDERS_TABLE_NAME y la que contiene el nombre del índice para ORDERS_CREATED_AT_INDEX. No copies esos valores manualmente si pueden obtenerse de las salidas. La política debe asociarse al rol del servicio, por ejemplo el task role de ECS, el execution role de Lambda o el rol de una instancia; nunca se deben generar credenciales de larga duración para el backend.

## Desarrollo local frente a AWS

El entorno local definido por docker-compose.yml e infra-local/ levanta un endpoint DynamoDB local y datos de desarrollo. Ese endpoint no es una tabla de AWS, no usa la política IAM creada por Terraform y normalmente se configura en el SDK con credenciales ficticias.

En cambio, terraform apply crea una tabla real en la cuenta y región configuradas. Esa tabla tiene cifrado, recuperación, etiquetas, facturación y controles IAM reales. Terraform no crea ni administra el endpoint local, y terraform destroy no elimina los contenedores ni los datos locales.

Antes de ejecutar el backend, verifica qué endpoint y qué variables de entorno está usando. No apuntes por accidente una aplicación de pruebas a la tabla real de staging o producción. Para desarrollo completamente local, conserva el endpoint local; para una prueba de integración en AWS, elimina la sobrescritura del endpoint y usa un rol con la política publicada por esta configuración.

## Operación y seguridad

La política evita comodines administrativos y limita el acceso a la tabla y a su índice. access_policy_json permite auditar el documento antes de asociarlo. Revisa los cambios de política en el plan y aplica el principio de mínimo privilegio también a quien ejecuta Terraform.

Fuera de desarrollo se recomienda enable_deletion_protection en true y point-in-time recovery habilitado. Evalúa una clave KMS administrada por el cliente solo cuando exista un requisito de control o auditoría, porque agrega permisos y costos operativos. El modo bajo demanda no elimina los costos de almacenamiento, índices, backups ni transferencia: revisa la estimación y las métricas después del despliegue.

// === ARCHIVO: infra/main.tf ===
# Configuración raíz del módulo de infraestructura de órdenes.
#
# Este archivo instancia el módulo reutilizable `modules/orders-table` y le
# entrega las variables del entorno. No se declaran credenciales: el provider
# fijo del proyecto usa la cadena estándar de resolución de AWS (variables de
# entorno, perfil compartido o rol de ejecución).

locals {
  # Prefijo lógico para nombrar recursos asociados al entorno. Se usa solo en
  # etiquetas y documentación; el nombre físico de la tabla lo controla
  # `orders_table_name` para evitar duplicar nombres manualmente.
  name_prefix = "${var.project_name}-${var.environment}"

  # Etiquetas obligatorias del chapter. `var.tags` puede agregar etiquetas del
  # equipo, pero no sobrescribe las de gobierno porque se fusiona primero.
  common_tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Component   = "orders-table"
      NamePrefix  = local.name_prefix
      AwsRegion   = var.aws_region
    },
    var.tags
  )
}

module "orders_table" {
  source = "./modules/orders-table"

  project_name                 = var.project_name
  environment                  = var.environment
  table_name                   = var.orders_table_name
  enable_deletion_protection   = var.enable_deletion_protection
  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  kms_key_arn                  = var.kms_key_arn
  tags                         = local.common_tags
}

// === ARCHIVO: infra/outputs.tf ===
# Salidas de la configuración raíz.
#
# Se reexponen los resultados del módulo para que el pipeline de despliegue,
# las pruebas de infraestructura o el operador puedan configurar el backend
# sin copiar nombres a mano. Los valores de entorno usan los alias
# `orders_*` que el módulo publica con la misma semántica que
# ORDERS_TABLE_NAME y ORDERS_CREATED_AT_INDEX.

output "orders_table_name" {
  description = "Nombre físico de la tabla de órdenes para configurar ORDERS_TABLE_NAME."
  value       = module.orders_table.orders_table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de órdenes para integraciones IAM y observabilidad."
  value       = module.orders_table.table_arn
}

output "orders_created_at_index" {
  description = "Nombre del GSI para configurar ORDERS_CREATED_AT_INDEX."
  value       = module.orders_table.orders_created_at_index
}

output "orders_access_policy_arn" {
  description = "ARN de la política IAM de mínimo privilegio que debe asociarse al rol del servicio."
  value       = module.orders_table.orders_access_policy_arn
}

output "orders_access_policy_name" {
  description = "Nombre de la política IAM creada para la tabla de órdenes."
  value       = module.orders_table.access_policy_name
}

output "orders_access_policy_json" {
  description = "Documento JSON de la política para auditoría y pruebas de mínimo privilegio."
  value       = module.orders_table.access_policy_json
}

output "orders_service_environment" {
  description = "Mapa de variables de entorno no sensibles que el backend necesita para usar la tabla real de AWS."
  value = {
    ORDERS_TABLE_NAME         = module.orders_table.orders_table_name
    ORDERS_CREATED_AT_INDEX   = module.orders_table.orders_created_at_index
    ORDERS_ACCESS_POLICY_ARN  = module.orders_table.orders_access_policy_arn
    AWS_REGION                = var.aws_region
  }
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `orders-test` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "orders-test" "id"

```
