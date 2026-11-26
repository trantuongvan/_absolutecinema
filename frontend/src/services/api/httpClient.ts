import type { ApiError, ApiResponse } from '@shared/types';
import { env } from '@/config/env';

export interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  timeoutMs?: number;
}

let authTokenProvider: (() => string | null) | null = null;

export function setAuthTokenProvider(provider: () => string | null): void {
  authTokenProvider = provider;
}

export async function httpRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, timeoutMs = 15000, headers, ...rest } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  const token = authTokenProvider?.();
  const mergedHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(headers as Record<string, string> | undefined),
  };

  try {
    const response = await fetch(`${env.apiBaseUrl}${path}`, {
      ...rest,
      headers: mergedHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const json = (await response.json()) as ApiResponse<T> | ApiError;

    if (!response.ok) {
      const apiErr = json as ApiError;
      throw {
        code: apiErr.code || 'HTTP_ERROR',
        message: apiErr.message || `Request failed with status ${response.status}`,
        status: response.status,
      } satisfies ApiError;
    }

    return (json as ApiResponse<T>).data;
  } finally {
    window.clearTimeout(timer);
  }
}
