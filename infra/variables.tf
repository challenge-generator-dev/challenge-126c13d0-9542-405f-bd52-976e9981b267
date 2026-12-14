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