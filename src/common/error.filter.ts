import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';

// Sends every error to the client as { status, errors: string[] }.
@Catch()
export class ErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger('Error');

  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse();

    if (exception instanceof HttpException) {
      const body = exception.getResponse() as string | { message: string | string[] };
      const message = typeof body === 'string' ? body : body.message;
      const errors = Array.isArray(message) ? message : [message];
      return res.status(exception.getStatus()).json({ status: exception.getStatus(), errors });
    }

    this.logger.error(exception);
    return res.status(500).json({ status: 500, errors: ['Something went wrong on the server'] });
  }
}
