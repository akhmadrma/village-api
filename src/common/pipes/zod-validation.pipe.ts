import { PipeTransform, BadRequestException } from '@nestjs/common';
import { z } from 'zod';

export class ZodValidationPipe<T> implements PipeTransform {
  constructor(private schema: z.ZodSchema<T>) {}

  transform(value: unknown): T {
    const result = this.schema.safeParse(value);

    if (!result.success) {
      const errors = this.formatZodError(result.error);
      throw new BadRequestException({
        message: 'Validation failed',
        errors,
      });
    }

    return result.data;
  }

  private formatZodError(error: z.ZodError): Record<string, string[]> {
    const formattedErrors: Record<string, string[]> = {};

    error.issues.forEach((issue) => {
      const path = issue.path.join('.') || 'root';
      if (!formattedErrors[path]) {
        formattedErrors[path] = [];
      }
      formattedErrors[path].push(issue.message);
    });

    return formattedErrors;
  }
}
