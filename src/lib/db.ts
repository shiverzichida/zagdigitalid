import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from 'pg';
import { getServerEnv } from './env';

declare global {
  // eslint-disable-next-line no-var
  var __zagPgPool: Pool | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getServerEnv('DATABASE_URL')?.trim());
}

export function getPool(): Pool {
  if (globalThis.__zagPgPool) {
    return globalThis.__zagPgPool;
  }

  const connectionString = getServerEnv('DATABASE_URL')?.trim();
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured');
  }

  const useSsl = getServerEnv('DATABASE_SSL') === 'true';

  const pool = new Pool({
    connectionString,
    max: 3,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 8000,
    keepAlive: true,
    ssl: useSsl ? { rejectUnauthorized: false } : false,
  });

  pool.on('error', (err) => {
    console.error('[pg-pool] Unexpected idle client error:', err.message);
  });

  globalThis.__zagPgPool = pool;
  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  const pool = getPool();
  return pool.query<T>(text, params);
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}
