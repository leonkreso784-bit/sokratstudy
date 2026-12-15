import { openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';
import { migrate, type SqlDb } from '@sokrat/study';

let raw: SQLiteDatabase | null = null;
let sql: SqlDb | null = null;
let depth = 0;

/** Singleton SqlDb over expo-sqlite (synchronous API). Nested `tx` calls join the outer transaction. */
export function db(): SqlDb {
  if (sql) return sql;
  const d = (raw = openDatabaseSync('sokrat.db'));
  sql = {
    run(q, params = []) {
      d.runSync(q, params as never[]);
    },
    all<T>(q: string, params: unknown[] = []) {
      return d.getAllSync<T>(q, params as never[]);
    },
    tx(fn) {
      if (depth > 0) return fn();
      depth++;
      try {
        d.withTransactionSync(fn);
      } finally {
        depth--;
      }
    },
  };
  return sql;
}

let migrated = false;
/** Opens the database and applies the schema once per launch. */
export function openAndMigrate(): SqlDb {
  const s = db();
  if (!migrated) {
    migrate(s);
    migrated = true;
  }
  return s;
}

/** Test/diagnostic hook: the underlying handle, if open. */
export const rawDb = () => raw;
