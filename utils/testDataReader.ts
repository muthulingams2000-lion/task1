import fs from 'fs';
import path from 'path';

/**
 * Reads and parses a JSON file from the testData/ folder at runtime.
 *
 * Most specs simply `import data from '../../testData/x.json'` — that's
 * simpler and type-checked at compile time, so it's the default approach
 * used throughout this framework. This helper exists for the cases direct
 * import can't cover: choosing a data file dynamically at runtime (e.g. a
 * different JSON per environment/locale decided by an env variable), or
 * reading test data from outside the compiled TS module graph.
 *
 * Usage:
 *   const data = readTestData<{ product: string }>('search.json');
 */
export function readTestData<T = unknown>(fileName: string): T {
  const fullPath = path.resolve(__dirname, '../testData', fileName);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  return JSON.parse(raw) as T;
}
