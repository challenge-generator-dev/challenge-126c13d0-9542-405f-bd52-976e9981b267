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