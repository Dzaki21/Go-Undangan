import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

/**
 * Supabase (dan sebagian provider Postgres lain) kadang butuh waktu lebih dari
 * 5 detik (default Prisma) untuk membuka koneksi pertama. Tanpa timeout yang
 * cukup, request login/register akan gagal dengan pesan
 * "Can't reach database server" walaupun database sebenarnya hidup.
 *
 * Parameter di bawah ditambahkan otomatis supaya tetap aman meskipun
 * DATABASE_URL di environment belum memuatnya.
 */
function normalizeDatabaseUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return rawUrl;

  try {
    const url = new URL(rawUrl);

    if (!url.searchParams.has('connect_timeout')) {
      url.searchParams.set('connect_timeout', '60');
    }
    if (!url.searchParams.has('pool_timeout')) {
      url.searchParams.set('pool_timeout', '30');
    }
    if (url.searchParams.get('pgbouncer') === 'true' && !url.searchParams.has('connection_limit')) {
      url.searchParams.set('connection_limit', '5');
    }

    return url.toString();
  } catch {
    // Jika URL tidak bisa diparse, biarkan Prisma yang melaporkan errornya.
    return rawUrl;
  }
}

const RETRYABLE_ERROR_CODES = new Set(['P1001', 'P1002', 'P1017', 'P2024']);
const RETRYABLE_OPERATIONS = new Set([
  'findUnique',
  'findUniqueOrThrow',
  'findFirst',
  'findFirstOrThrow',
  'findMany',
  'count',
  'aggregate',
  'groupBy',
]);

const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 1000;

export function isConnectionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;

  const { errorCode, message = '' } = error as { errorCode?: string; message?: string };
  if (errorCode && RETRYABLE_ERROR_CODES.has(errorCode)) return true;

  return (
    message.includes("Can't reach database server") ||
    message.includes('Timed out fetching a new connection') ||
    message.includes('Connection reset by peer') ||
    message.includes('ECONNRESET') ||
    message.includes('ENOTFOUND') ||
    message.includes('tenant/user')
  );
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

function createPrismaClient() {
  const databaseUrl = normalizeDatabaseUrl(process.env.DATABASE_URL);

  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    ...(databaseUrl ? { datasources: { db: { url: databaseUrl } } } : {}),
  }).$extends({
    query: {
      $allOperations: async ({ operation, args, query }) => {
        let attempt = 1;

        while (true) {
          try {
            return await query(args);
          } catch (error) {
            const canRetry =
              RETRYABLE_OPERATIONS.has(operation) && isConnectionError(error) && attempt < MAX_ATTEMPTS;

            if (!canRetry) throw error;

            await sleep(RETRY_DELAY_MS * attempt);
            attempt += 1;
          }
        }
      },
    },
  });
}

type PrismaClientWithRetry = ReturnType<typeof createPrismaClient>;

const globalForPrisma = global as unknown as { prisma: PrismaClientWithRetry | undefined };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
