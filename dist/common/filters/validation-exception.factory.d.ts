import { ValidationError, BadRequestException } from '@nestjs/common';
export declare const validationExceptionFactory: (errors: ValidationError[]) => BadRequestException;
