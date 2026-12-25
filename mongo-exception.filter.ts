import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    if (exception?.code === 11000) {
      const fields = Object.keys(exception.keyPattern || exception.keyValue || {}).join(', ');
      return response.status(HttpStatus.CONFLICT).json({
        statusCode: HttpStatus.CONFLICT,
        message: fields ? `A record with this ${fields} already exists` : 'Duplicate record',
        error: 'Conflict',
      });
    }
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const body = exception instanceof HttpException
      ? exception.getResponse()
      : { statusCode: status, message: 'Internal server error', error: 'Internal Server Error' };
    return response.status(status).json(body);
  }
}
