import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Inject,
  type LoggerService,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

interface PrismaErrorResponse {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  message: string;
  field?: string;
  errorCode?: string;
}

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  constructor(
    @Inject(WINSTON_MODULE_NEST_PROVIDER)
    private readonly logger: LoggerService,
  ) {}

  catch(
    exception: Prisma.PrismaClientKnownRequestError,
    host: ArgumentsHost,
  ): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Database error occurred';
    let field: string | undefined;

    // Handle P2002: Unique constraint violation
    if (exception.code === 'P2002') {
      status = HttpStatus.CONFLICT; // 409 Conflict

      // Extract field name from meta or parse from message
      // Example message: "Unique constraint failed on the fields: (`nik`)"
      let violatedFields: string[] = [];

      // Try to get from meta first
      const meta = exception.meta as { target?: string[]; columns?: string[] };
      violatedFields = meta?.target || meta?.columns || [];

      // If meta doesn't have fields, parse from message
      if (violatedFields.length === 0) {
        const fieldMatch = exception.message.match(/fields: \((.*?)\)/);
        if (fieldMatch) {
          const fieldsStr = fieldMatch[1];
          // Remove backticks and split by comma
          violatedFields = fieldsStr
            .replace(/`/g, '')
            .split(',')
            .map((f) => f.trim());
        }
      }

      if (violatedFields.length > 0) {
        field = violatedFields.join(', ');
        message = `A record with this ${field} already exists`;

        // More specific messages for common fields
        if (violatedFields.includes('nik')) {
          message = 'A resident with this NIK already exists';
        } else if (violatedFields.includes('email')) {
          message = 'A user with this email already exists';
        }
      } else {
        message = 'A unique constraint violation occurred';
      }

      this.logger.warn(
        `Unique constraint violation on ${field || 'unknown field'}: ${exception.message}`,
        'PrismaExceptionFilter',
      );
    }
    // Handle P2025: Record not found
    else if (exception.code === 'P2025') {
      status = HttpStatus.NOT_FOUND; // 404
      message = 'Record not found';

      this.logger.warn(
        `Record not found: ${exception.message}`,
        'PrismaExceptionFilter',
      );
    }
    // Handle other Prisma errors
    else {
      this.logger.error(
        `Prisma error ${exception.code}: ${exception.message}`,
        exception.stack,
        'PrismaExceptionFilter',
      );
    }

    const errorResponse: PrismaErrorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      ...(field && { field }),
      errorCode: exception.code,
    };

    response.status(status).json(errorResponse);
  }
}
