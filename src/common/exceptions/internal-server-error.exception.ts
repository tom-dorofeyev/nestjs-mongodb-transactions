import { InternalServerErrorException as NestInternalServerErrorException } from '@nestjs/common';

export class InternalServerErrorException extends NestInternalServerErrorException {
  constructor(message?: string) {
    super(message || 'An error occurred while processing your request');
  }
}
