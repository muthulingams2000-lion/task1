import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root. Explicit path keeps this reliable
// regardless of the working directory the test runner is invoked from.
dotenv.config({ path: path.resolve(__dirname, '../.env') });

/**
 * Centralized, typed access to environment configuration.
 * playwright.config.ts, fixtures, page objects, and API helpers all
 * import ENV from here instead of reading process.env directly — one
 * place to add validation, defaults, and typing.
 */
function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const ENV = {
  BASE_URL: required('BASE_URL', 'https://www.amazon.in'),
  API_BASE_URL: required('API_BASE_URL', 'https://petstore.swagger.io/v2'),
  TIMEOUT: Number(process.env.TIMEOUT ?? 30000),
  ACTION_TIMEOUT: Number(process.env.ACTION_TIMEOUT ?? 15000),
  NAVIGATION_TIMEOUT: Number(process.env.NAVIGATION_TIMEOUT ?? 30000),
  HEADLESS: (process.env.HEADLESS ?? 'false').toLowerCase() !== 'false',
  RETRIES: Number(process.env.RETRIES ?? 1),
  WORKERS: process.env.WORKERS ? Number(process.env.WORKERS) : undefined,
  ENVIRONMENT: process.env.ENVIRONMENT ?? 'qa',
};
