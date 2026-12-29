import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { tap } from 'rxjs/operators';

// Adds an X-Duration header showing how long the handler took.
@Injectable()
export class DurationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const start = Date.now();
    const res = context.switchToHttp().getResponse();
    return next.handle().pipe(tap(() => res.setHeader('X-Duration', `${Date.now() - start}ms`)));
  }
}
