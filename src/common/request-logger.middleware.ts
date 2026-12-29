import { Injectable, Logger, NestMiddleware } from '@nestjs/common';

// Logs every request once its response has been sent.
@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: any, res: any, next: () => void) {
    res.on('finish', () => this.logger.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`));
    next();
  }
}
