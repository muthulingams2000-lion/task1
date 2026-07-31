/**
 * Generic, framework-agnostic helper functions used across UI and API tests.
 * Nothing here touches Playwright directly, so these are trivially unit-testable.
 */
export class CommonUtils {
  /** Generates a random alphanumeric string of the given length (default 8). */
  static randomString(length = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /** Generates a random integer, useful for unique numeric ids (e.g. pet ids). */
  static randomNumber(min = 1000, max = 999999): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /** Generates a random, syntactically valid email address for test data. */
  static randomEmail(domain = 'example.com'): string {
    return `${CommonUtils.randomString(10).toLowerCase()}@${domain}`;
  }

  /** Returns the current date. 'ISO' (default) is sortable/comparable; 'locale' is human-readable. */
  static currentDate(format: 'ISO' | 'locale' = 'ISO'): string {
    const now = new Date();
    return format === 'ISO' ? now.toISOString() : now.toLocaleDateString();
  }

  /** Generates a unique name by suffixing a base string with a random token. */
  static uniqueName(prefix: string): string {
    return `${prefix}_${CommonUtils.randomString(6)}`;
  }

  /** Pauses execution for the given number of milliseconds. Use sparingly — prefer Playwright's auto-waiting. */
  static async delay(ms: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  /** Retries an async operation until it succeeds or the attempt budget is exhausted. */
  static async retry<T>(fn: () => Promise<T>, attempts = 3, delayMs = 1000): Promise<T> {
    let lastError: unknown;
    for (let i = 0; i < attempts; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        if (i < attempts - 1) {
          await CommonUtils.delay(delayMs);
        }
      }
    }
    throw lastError;
  }

  /** Normalizes whitespace in a string — handy for comparing scraped UI text. */
  static normalizeText(text: string): string {
    return text.replace(/\s+/g, ' ').trim();
  }
}
