export interface HttpRequest {
  params: Record<string, string>;
  query: Record<string, string | undefined>;
  body: unknown;
  headers: Record<string, string | undefined>;
}

export interface HttpResponse {
  status(code: number): HttpResponse;
  json(payload: unknown): void;
}

export type NextFn = (err?: unknown) => void;

export function requireAuth(req: HttpRequest, res: HttpResponse, next: NextFn): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({
      code: 'UNAUTHORIZED',
      message: 'Authentication token is required.',
      status: 401,
    });
    return;
  }
  next();
}
