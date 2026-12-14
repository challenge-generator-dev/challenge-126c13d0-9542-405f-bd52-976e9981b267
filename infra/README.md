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