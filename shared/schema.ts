import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const scans = pgTable("scans", {
  id: serial("id").primaryKey(),
  url: text("url"),
  qrData: text("qr_data"),
  upiId: text("upi_id"),
  merchantName: text("merchant_name"),
  riskScore: integer("risk_score").notNull(), // 0-100
  result: jsonb("result").notNull(), // The full analysis JSON
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertScanSchema = createInsertSchema(scans).omit({ id: true, createdAt: true });

export type Scan = typeof scans.$inferSelect;
export type InsertScan = z.infer<typeof insertScanSchema>;

// Export chat models from integration (even if not strictly using them for the main flow, good practice to keep)
export * from "./models/chat";
