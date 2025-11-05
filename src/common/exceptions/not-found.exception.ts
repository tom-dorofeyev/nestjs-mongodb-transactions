import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class NotFoundException extends HttpException {
  constructor(message?: string) {
    super(message || 'Resource not found', HttpStatus.NOT_FOUND);
  }
}
