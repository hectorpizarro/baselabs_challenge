import { pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";

// User, syncs with Supabase auth table
export const bl_user = pgTable("bl_user", {
	user_id: uuid("user_id").primaryKey(),
	fullname: text("fullname").notNull(),
});

// Corn, stores user purchases
export const bl_corn = pgTable("bl_corn", {
	id: serial("id").primaryKey(),
	user_id: uuid("user_id").references(() => bl_user.user_id), // Link to user
	created_at: timestamp("created_at").defaultNow(),
});
