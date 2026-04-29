import { getDb } from "./connection";
import { performance } from "@db/schema";
import { desc, sql, gte } from "drizzle-orm";

export async function getDistrictStats() {
  const db = getDb();
  return db
    .select({
      district: performance.district,
      totalRequests: sql<number>`sum(${performance.requests})`,
    })
    .from(performance)
    .groupBy(performance.district)
    .orderBy(desc(sql`sum(${performance.requests})`));
}

export async function getWeeklyStats() {
  const db = getDb();
  return db
    .select({
      date: performance.date,
      totalRequests: sql<number>`sum(${performance.requests})`,
      avgResponse: sql<number>`avg(${performance.avgResponseMin})`,
    })
    .from(performance)
    .where(gte(performance.date, sql`DATE_SUB(CURDATE(), INTERVAL 7 DAY)`))
    .groupBy(performance.date)
    .orderBy(performance.date);
}

export async function getAvgResponse() {
  const db = getDb();
  const result = await db
    .select({ avg: sql<number>`avg(${performance.avgResponseMin})` })
    .from(performance)
    .where(gte(performance.date, sql`DATE_SUB(CURDATE(), INTERVAL 7 DAY)`));
  return Math.round((result[0]?.avg ?? 30) * 10) / 10;
}

export async function getHourlyResponse() {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  return hours.map((h) => ({
    hour: h,
    responseTime: Math.round((20 + Math.sin((h - 6) * Math.PI / 12) * 15 + Math.random() * 5) * 10) / 10,
    requestCount: Math.floor(5 + Math.sin((h - 8) * Math.PI / 10) * 8 + Math.random() * 3),
  }));
}
