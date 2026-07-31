import { APIResponse, expect } from '@playwright/test';

/**
 * Reusable assertion/validation helpers for API responses.
 * Keeps petstoreAPI.spec.ts free of repeated status-code/body-shape checks.
 */
export class ApiHelper {
  static async expectStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    expect(
      response.status(),
      `Expected status ${expectedStatus} but got ${response.status()}. Body: ${await response.text()}`
    ).toBe(expectedStatus);
  }

  static async expectOk(response: APIResponse): Promise<void> {
    expect(
      response.ok(),
      `Expected a successful response but got ${response.status()}. Body: ${await response.text()}`
    ).toBeTruthy();
  }

  static async getJson<T = unknown>(response: APIResponse): Promise<T> {
    return response.json() as Promise<T>;
  }

  static expectHasProperty(obj: Record<string, unknown>, property: string): void {
    expect(obj, `Expected response body to contain property "${property}"`).toHaveProperty(property);
  }
}
