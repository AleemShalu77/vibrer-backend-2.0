import { ValidationError, BadRequestException } from '@nestjs/common';

export const validationExceptionFactory = (errors: ValidationError[]) => {
  const formatError = (errors: ValidationError[]): string[] => {
    return errors.map(err => {
      if (err.children && err.children.length > 0) {
        return formatError(err.children);
      }
      return err.constraints ? Object.values(err.constraints) : [];
    }).flat();
  };

  const messages = formatError(errors);
  return new BadRequestException({ message: messages[0] || 'Validation error', result: null });
};
