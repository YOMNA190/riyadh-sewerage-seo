import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  float,
  int,
} from "drizzle-orm/mysql-core";

export const calls = mysqlTable("calls", {
  id: serial("id").primaryKey(),
  phone: varchar("phone", { length: 20 }).notNull(),
  source: mysqlEnum("source", ["website", "whatsapp", "phone", "referral"]).notNull(),
  status: mysqlEnum("status", ["new", "in_progress", "completed", "cancelled"]).notNull().default("new"),
  district: varchar("district", { length: 100 }),
  serviceType: varchar("service_type", { length: 100 }),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const performance = mysqlTable("performance", {
  id: serial("id").primaryKey(),
  date: varchar("date", { length: 10 }).notNull(),
  district: varchar("district", { length: 100 }).notNull(),
  requests: int("requests").notNull().default(0),
  avgResponseMin: float("avg_response_min").notNull().default(0),
  completedCount: int("completed_count").notNull().default(0),
  customerRating: float("customer_rating").notNull().default(5),
});
