import { DatabaseSync } from 'node:sqlite';
import type { SqlDb } from '../src';

/** In-memory SqlDb over node:sqlite for tests. The app wraps expo-sqlite in the same interface. */
export function memoryDb(): SqlDb {
  const raw = new DatabaseSync(':memory:');
  let depth = 0;
  return {
    run(sql, params = []) {
      raw.prepare(sql).run(...(params as never[]));
    },
    all<T>(sql: string, params: unknown[] = []) {
      return raw.prepare(sql).all(...(params as never[])) as T[];
    },
    tx(fn) {
      if (depth > 0) return fn();
      raw.exec('BEGIN');
      depth++;
      try {
        fn();
        raw.exec('COMMIT');
      } catch (e) {
        raw.exec('ROLLBACK');
        throw e;
      } finally {
        depth--;
      }
    },
  };
}
