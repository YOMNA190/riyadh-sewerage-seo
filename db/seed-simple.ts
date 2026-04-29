import { drizzle } from "drizzle-orm/mysql2";
import { createConnection } from "mysql2/promise";
import { calls, performance } from "./schema";
import { sql } from "drizzle-orm";

async function seed() {
  const url = process.env.DATABASE_URL || "";
  console.log("Connecting to DB...");
  const connection = await createConnection(url);
  const db = drizzle(connection, { mode: "planetscale" });

  console.log("Checking existing data...");
  const existing = await db.select({ count: sql<number>`count(*)` }).from(calls);
  if ((existing[0]?.count ?? 0) > 0) {
    console.log("Already seeded. Count:", existing[0].count);
    await connection.end();
    return;
  }

  const districts = [
    "الياسمين", "الصحافة", "الملقا", "النرجس", "حي الشفاء",
    "نمار", "حي لبن", "الروضة", "العليا", "المروج",
  ];
  const services = ["تسليك مجاري", "شفط بيارات", "تنظيف خزانات", "تسليك بالكمبروسر"];
  const statuses = ["new", "in_progress", "completed", "completed", "completed"] as const;
  const sources = ["website", "whatsapp", "phone", "phone", "referral"] as const;

  console.log("Inserting 50 calls...");
  const callValues = [];
  for (let i = 0; i < 50; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    callValues.push({
      phone: `05${Math.floor(10000000 + Math.random() * 89999999)}`,
      source: sources[Math.floor(Math.random() * sources.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      district: districts[Math.floor(Math.random() * districts.length)],
      serviceType: services[Math.floor(Math.random() * services.length)],
      notes: "طلب خدمة",
      createdAt: date,
    });
  }
  await db.insert(calls).values(callValues);
  console.log("Calls inserted.");

  console.log("Inserting performance data...");
  const perfValues = [];
  for (let i = 0; i < 14; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    for (const district of districts.slice(0, 5)) {
      perfValues.push({
        date: dateStr,
        district,
        requests: Math.floor(Math.random() * 15) + 1,
        avgResponseMin: Math.floor(Math.random() * 40) + 15,
        completedCount: Math.floor(Math.random() * 10) + 1,
        customerRating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
      });
    }
  }
  await db.insert(performance).values(perfValues);
  console.log("Performance data inserted.");

  await connection.end();
  console.log("Seed complete!");
}

seed().catch((e) => {
  console.error("Seed error:", e);
  process.exit(1);
});
