import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class InternalServerErrorException extends HttpException {
  constructor(message?: string) {
    super(message || 'An error occurred while processing your request', HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
