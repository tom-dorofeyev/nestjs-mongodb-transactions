import { HttpException as NestHttpException, HttpStatus } from '@nestjs/common';

export class HttpException extends NestHttpException {
  constructor(response: string | Record<string, any>, status: HttpStatus) {
    super(response, status);
  }
}
