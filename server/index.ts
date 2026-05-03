/**
 * Inline Backend — Hono + tRPC + Drizzle ORM
 * This is the complete serverless backend for the Drain Cleaning Dashboard.
 * It is imported as a module and mounted by the Hono entry point.
 */
import { Hono } from "hono";
import { trpcServer } from "@trpc-server-adaptor/hono";
import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { eq, sql, desc, and, gte } from "drizzle-orm";
import { createPool } from "mysql2/promise";

// ─── Schema ───────────────────────────────────────────────────────────────────
import {
  int,
  mysqlTable,
  varchar,
  timestamp,
  float,
  mysqlEnum,
} from "drizzle-orm/mysql-core";

export const calls = mysqlTable("calls", {
  id: int("id").primaryKey().autoincrement(),
  phone: varchar("phone", { length: 20 }).notNull(),
  source: mysqlEnum("source", ["website", "whatsapp", "phone", "referral"]).notNull(),
  status: mysqlEnum("status", ["new", "in_progress", "completed", "cancelled"]).notNull().default("new"),
  district: varchar("district", { length: 100 }),
  serviceType: varchar("service_type", { length: 100 }),
  notes: varchar("notes", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const performance = mysqlTable("performance", {
  id: int("id").primaryKey().autoincrement(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  district: varchar("district", { length: 100 }).notNull(),
  requests: int("requests").notNull().default(0),
  avgResponseMin: float("avg_response_min").notNull().default(0),
  completedCount: int("completed_count").notNull().default(0),
  customerRating: float("customer_rating").notNull().default(5),
});

// ─── tRPC Setup ───────────────────────────────────────────────────────────────
const t = initTRPC.create();

const appRouter = t.router({
  // ── Calls CRUD ────────────────────────────────────────────────────────────
  call: {
    list: t.procedure
      .input(z.object({ status: z.string().optional(), limit: z.number().optional() }).optional())
      .query(async ({ input }) => {
        const db = getDb();
        const where = input?.status ? eq(calls.status, input.status as any) : undefined;
        const rows = await db
          .select()
          .from(calls)
          .where(where)
          .orderBy(desc(calls.createdAt))
          .limit(input?.limit ?? 100);
        return rows;
      }),

    create: t.procedure
      .input(
        z.object({
          phone: z.string().min(1),
          source: z.enum(["website", "whatsapp", "phone", "referral"]),
          district: z.string().optional(),
          serviceType: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = getDb();
        const result = await db.insert(calls).values({
          phone: input.phone,
          source: input.source,
          status: "new",
          district: input.district,
          serviceType: input.serviceType,
          notes: input.notes,
        });
        return { id: Number(result[0].insertId) };
      }),

    updateStatus: t.procedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "in_progress", "completed", "cancelled"]),
        })
      )
      .mutation(async ({ input }) => {
        const db = getDb();
        await db
          .update(calls)
          .set({ status: input.status, updatedAt: new Date() })
          .where(eq(calls.id, input.id));
        return { success: true };
      }),

    delete: t.procedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(calls).where(eq(calls.id, input.id));
        return { success: true };
      }),
  },

  // ── Performance / Analytics ───────────────────────────────────────────────
  performance: {
    summary: t.procedure.query(async () => {
      const db = getDb();
      const today = new Date().toISOString().split("T")[0];

      const todayRequests = await db
        .select({ count: sql<number>`count(*)` })
        .from(calls)
        .where(sql`DATE(${calls.createdAt}) = ${today}`);

      const totalCompleted = await db
        .select({ count: sql<number>`count(*)` })
        .from(calls)
        .where(eq(calls.status, "completed"));

      const totalCalls = await db
        .select({ count: sql<number>`count(*)` })
        .from(calls);

      const avgResponse = await db
        .select({ avg: sql<number>`avg(${performance.avgResponseMin})` })
        .from(performance)
        .where(gte(performance.date, sql`DATE_SUB(CURDATE(), INTERVAL 7 DAY)`));

      return {
        todayRequests: todayRequests[0]?.count ?? 0,
        totalCompleted: totalCompleted[0]?.count ?? 0,
        totalCalls: totalCalls[0]?.count ?? 0,
        avgResponseMin: Math.round((avgResponse[0]?.avg ?? 30) * 10) / 10,
        completionRate:
          totalCalls[0]?.count > 0
            ? Math.round(((totalCompleted[0]?.count ?? 0) / totalCalls[0].count) * 100)
            : 0,
      };
    }),

    byDistrict: t.procedure.query(async () => {
      const db = getDb();
      const rows = await db
        .select({
          district: performance.district,
          totalRequests: sql<number>`sum(${performance.requests})`,
        })
        .from(performance)
        .groupBy(performance.district)
        .orderBy(desc(sql`sum(${performance.requests})`));
      return rows;
    }),

    weekly: t.procedure.query(async () => {
      const db = getDb();
      const rows = await db
        .select({
          date: performance.date,
          totalRequests: sql<number>`sum(${performance.requests})`,
          avgResponse: sql<number>`avg(${performance.avgResponseMin})`,
        })
        .from(performance)
        .where(gte(performance.date, sql`DATE_SUB(CURDATE(), INTERVAL 7 DAY)`))
        .groupBy(performance.date)
        .orderBy(performance.date);
      return rows;
    }),

    hourlyResponse: t.procedure.query(async () => {
      // Simulated hourly response data
      const hours = Array.from({ length: 24 }, (_, i) => i);
      return hours.map((h) => ({
        hour: h,
        responseTime: 20 + Math.sin((h - 6) * Math.PI / 12) * 15 + Math.random() * 5,
        requestCount: Math.floor(5 + Math.sin((h - 8) * Math.PI / 10) * 8 + Math.random() * 3),
      }));
    }),
  },
});

export type AppRouter = typeof appRouter;

// ─── DB Connection ────────────────────────────────────────────────────────────
let pool: mysql.Pool | null = null;

function getPool() {
  if (!pool) {
    const url = process.env.DATABASE_URL || "mysql://root@localhost:3306/drain_cleaning";
    pool = createPool({ uri: url, connectionLimit: 10 });
  }
  return pool;
}

function getDb() {
  return drizzle(getPool());
}

// ─── Seed Data ────────────────────────────────────────────────────────────────
export async function seedDatabase() {
  const db = getDb();

  // Check if we already have data
  const existing = await db.select({ count: sql<number>`count(*)` }).from(calls);
  if ((existing[0]?.count ?? 0) > 0) return;

  const districts = [
    "الياسمين", "الصحافة", "الملقا", "النرجس", "حي الشفاء",
    "نمار", "حي لبن", "الروضة", "العليا", "المروج",
  ];
  const services = ["تسليك مجاري", "كشف تسربات", "تنظيف خزانات", "تسليك بالكمبروسر"];
  const statuses: ("new" | "in_progress" | "completed" | "cancelled")[] = ["new", "in_progress", "completed", "completed", "completed"];
  const sources: ("website" | "whatsapp" | "phone" | "referral")[] = ["website", "whatsapp", "phone", "phone", "referral"];

  // Seed 50 calls
  for (let i = 0; i < 50; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    await db.insert(calls).values({
      phone: `05${Math.floor(10000000 + Math.random() * 89999999)}`,
      source: sources[Math.floor(Math.random() * sources.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      district: districts[Math.floor(Math.random() * districts.length)],
      serviceType: services[Math.floor(Math.random() * services.length)],
      notes: `طلب خدمة ${services[Math.floor(Math.random() * services.length)]}`,
      createdAt: date,
    });
  }

  // Seed 14 days of performance data
  for (let i = 0; i < 14; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    for (const district of districts.slice(0, 5)) {
      await db.insert(performance).values({
        date: dateStr,
        district,
        requests: Math.floor(Math.random() * 15) + 1,
        avgResponseMin: Math.floor(Math.random() * 40) + 15,
        completedCount: Math.floor(Math.random() * 10) + 1,
        customerRating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
      });
    }
  }
}

// ─── Hono App ─────────────────────────────────────────────────────────────────
const app = new Hono();

// Mount tRPC
app.use(
  "/trpc/*",
  trpcServer({
    router: appRouter,
    createContext: () => ({}),
  })
);

// Health check
app.get("/health", (c) => c.json({ status: "ok", time: new Date().toISOString() }));

export default app;
