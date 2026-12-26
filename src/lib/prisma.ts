import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Next.js builds every route as its own serverless function, so each one
// gets its own module scope and therefore its own PrismaClient — dozens of
// independent connection pools against the same Supabase pooler. Several
// admin pages fire 4-6 Prisma calls via Promise.all (see dashboard,
// content/people, content/homepage), so the pool needs enough connections
// for those to actually run concurrently — capping it to 1 (an earlier
// version of this fix) serialized them instead, turning a page with 6
// parallel queries into 6x the latency. 5 covers the widest fan-out while
// still bounding the per-function total (vs. Prisma's uncapped default of
// num_cpus * 2 + 1) so the aggregate across every route's function stays
// well within the pooler's connection limit. Appended here instead of on
// the DATABASE_URL secret itself, since that secret is write-only on
// Vercel (type "Secret") and can't be read back to safely edit.
function withConnectionLimit(url: string | undefined) {
  if (!url) return url;
  if (/\bconnection_limit=/.test(url)) return url;
  return `${url}${url.includes("?") ? "&" : "?"}connection_limit=5`;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    datasources: { db: { url: withConnectionLimit(process.env.DATABASE_URL) } },
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
