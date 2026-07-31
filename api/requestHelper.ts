import { APIRequestContext, APIResponse } from '@playwright/test';
import { ENV } from '../config/env';

/**
 * Thin, reusable wrapper around Playwright's APIRequestContext exposing
 * GET / POST / PUT / DELETE. Centralizes base URL resolution, default
 * headers, and timeouts so every API service class (e.g. petStoreAPI)
 * shares identical request behaviour instead of duplicating plumbing.
 */
export class RequestHelper {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  private buildUrl(path: string): string {
    return path.startsWith('http') ? path : `${ENV.API_BASE_URL}${path}`;
  }

  async get(path: string, params?: Record<string, string | number>): Promise<APIResponse> {
    return this.request.get(this.buildUrl(path), { params, timeout: ENV.ACTION_TIMEOUT });
  }

  async post(path: string, data?: unknown): Promise<APIResponse> {
    return this.request.post(this.buildUrl(path), {
      data,
      headers: { 'Content-Type': 'application/json' },
      timeout: ENV.ACTION_TIMEOUT,
    });
  }

  async put(path: string, data?: unknown): Promise<APIResponse> {
    return this.request.put(this.buildUrl(path), {
      data,
      headers: { 'Content-Type': 'application/json' },
      timeout: ENV.ACTION_TIMEOUT,
    });
  }

  async delete(path: string): Promise<APIResponse> {
    return this.request.delete(this.buildUrl(path), { timeout: ENV.ACTION_TIMEOUT });
  }
}
