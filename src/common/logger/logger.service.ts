import { Injectable, Logger as NestLogger } from '@nestjs/common';

@Injectable()
export class Logger {
  private logger: NestLogger;

  constructor(context?: string) {
    this.logger = new NestLogger(context);
  }

  log(message: string, context?: string) {
    if (context) {
      this.logger.log(message, context);
    } else {
      this.logger.log(message);
    }
  }

  error(message: string, trace?: string, context?: string) {
    if (trace && context) {
      this.logger.error(message, trace, context);
    } else if (trace) {
      this.logger.error(message, trace);
    } else {
      this.logger.error(message);
    }
  }

  warn(message: string, context?: string) {
    if (context) {
      this.logger.warn(message, context);
    } else {
      this.logger.warn(message);
    }
  }

  debug(message: string, context?: string) {
    if (context) {
      this.logger.debug(message, context);
    } else {
      this.logger.debug(message);
    }
  }

  setContext(context: string) {
    this.logger = new NestLogger(context);
  }
}
