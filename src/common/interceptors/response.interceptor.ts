import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  status: number;
  message: string;
  result: T;
  totalRecords?: number;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map(data => {
        let result = data;
        let message = 'Success';
        let totalRecords = undefined;

        if (data && typeof data === 'object') {
          if (data.message) {
            message = data.message;
            delete data.message;
          }
          if (data.result !== undefined) {
            result = data.result;
          }
          if (data.totalRecords !== undefined) {
            totalRecords = data.totalRecords;
          }
        }

        return {
          status: 1,
          message,
          result: result !== undefined ? result : data,
          totalRecords,
        };
      }),
    );
  }
}
