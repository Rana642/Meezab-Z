// D1 access helper. `env.DB` is the D1 binding declared in wrangler.jsonc.
import { env } from 'cloudflare:workers';

export function getDB(): any {
  return (env as any).DB;
}

export function parseJSON<T = any>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function all<T = any>(sql: string, ...binds: unknown[]): Promise<T[]> {
  const res = await getDB().prepare(sql).bind(...binds).all();
  return (res.results ?? []) as T[];
}

export async function first<T = any>(sql: string, ...binds: unknown[]): Promise<T | null> {
  return (await getDB().prepare(sql).bind(...binds).first()) as T | null;
}
