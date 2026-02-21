import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import "dotenv/config";

const client = postgres(process.env.DATABASE_URL, { prepare: false });

// Singleton used to query db
const db = drizzle(client);

export { db };
