import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class BadRequestException extends HttpException {
  constructor(message?: string) {
    super(message || 'Bad request', HttpStatus.BAD_REQUEST);
  }
}
