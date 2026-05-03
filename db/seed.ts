import { getDb } from "../api/queries/connection";
import { calls, performance } from "@db/schema";
import { sql } from "drizzle-orm";

async function seed() {
  const db = getDb();

  const existing = await db.select({ count: sql<number>`count(*)` }).from(calls);
  if ((existing[0]?.count ?? 0) > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  const districts = [
    "الياسمين", "الصحافة", "الملقا", "النرجس", "حي الشفاء",
    "نمار", "حي لبن", "الروضة", "العليا", "المروج",
  ];
  const services = ["تسليك مجاري", "كشف تسربات", "تنظيف خزانات", "تسليك بالكمبروسر"];
  const statuses = ["new", "in_progress", "completed", "completed", "completed"] as const;
  const sources = ["website", "whatsapp", "phone", "phone", "referral"] as const;

  console.log("Seeding calls...");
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

  console.log("Seeding performance data...");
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

  console.log("Seed complete!");
}

seed().catch(console.error);
