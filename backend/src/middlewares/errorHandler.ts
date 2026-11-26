import type { ApiError } from '../../../shared/types/api';
import type { HttpRequest, HttpResponse, NextFn } from './auth.middleware';

export function errorHandler(
  err: unknown,
  _req: HttpRequest,
  res: HttpResponse,
  _next: NextFn,
): void {
  const status = typeof (err as ApiError)?.status === 'number' ? (err as ApiError).status : 500;
  const payload: ApiError = {
    code: (err as ApiError)?.code || 'INTERNAL_SERVER_ERROR',
    message: err instanceof Error ? err.message : 'Unexpected server error',
    status,
  };
  res.status(status).json(payload);
}
