import {
	index,
	pgTable,
	serial,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";

// Drizzle tables schema

// User, syncs with Supabase auth table
export const bl_user = pgTable("bl_user", {
	user_id: uuid("user_id").primaryKey(),
	fullname: text("fullname").notNull(),
});

// Corn, stores user purchases
export const bl_corn = pgTable(
	"bl_corn",
	{
		id: serial("id").primaryKey(),
		user_id: uuid("user_id").references(() => bl_user.user_id),
		created_at: timestamp("created_at").defaultNow(),
	},
	(table) => [
		index("user_id_created_at_idx").on(table.user_id, table.created_at),
	],
);
