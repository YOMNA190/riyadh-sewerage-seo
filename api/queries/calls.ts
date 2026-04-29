import { getDb } from "./connection";
import { calls } from "@db/schema";
import { eq, desc, sql } from "drizzle-orm";

export async function listCalls(opts?: { status?: string; limit?: number }) {
  const db = getDb();
  const where = opts?.status ? eq(calls.status, opts.status as any) : undefined;
  return db
    .select()
    .from(calls)
    .where(where)
    .orderBy(desc(calls.createdAt))
    .limit(opts?.limit ?? 100);
}

export async function createCall(data: {
  phone: string;
  source: "website" | "whatsapp" | "phone" | "referral";
  district?: string;
  serviceType?: string;
  notes?: string;
}) {
  const db = getDb();
  const result = await db.insert(calls).values({
    phone: data.phone,
    source: data.source,
    status: "new",
    district: data.district,
    serviceType: data.serviceType,
    notes: data.notes,
  });
  return { id: Number(result[0].insertId) };
}

export async function updateCallStatus(id: number, status: "new" | "in_progress" | "completed" | "cancelled") {
  const db = getDb();
  await db
    .update(calls)
    .set({ status, updatedAt: new Date() })
    .where(eq(calls.id, id));
  return { success: true };
}

export async function deleteCall(id: number) {
  const db = getDb();
  await db.delete(calls).where(eq(calls.id, id));
  return { success: true };
}

export async function getCallSummary() {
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

  return {
    todayRequests: todayRequests[0]?.count ?? 0,
    totalCompleted: totalCompleted[0]?.count ?? 0,
    totalCalls: totalCalls[0]?.count ?? 0,
  };
}
