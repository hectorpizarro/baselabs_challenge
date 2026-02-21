import { eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_corn, bl_user } from "../db/schema.js";
import { RateLimitError } from "../errors/RateLimitError.js";
import { debug } from "../lib/debug.js";
import { PURCHASE_RATE_TIME } from "./constants.js";

//TODO check table indexes

const getCornPurchaseTotal = async (userId) => {
	debug("A1");
	const [stats] = await db
		.select({
			totalCorns: sql`count(*)`.mapWith(Number),
			lastPurchase: sql`max(${bl_corn.created_at})`.mapWith(bl_corn.created_at),
			dbNow: sql`now()`.mapWith(bl_corn.created_at),
		})
		.from(bl_corn)
		.where(eq(bl_corn.user_id, userId));

	debug("A2", stats);

	if (!stats) {
		debug("A3");
		throw new Error("Purchase history not available");
	}

	debug("A4", stats.dbNow);

	const { totalCorns, lastPurchase, dbNow } = stats;
	const timeLeft = getTimeLeft(dbNow, lastPurchase);

	return { totalCorns, timeLeft };
};

const putCornPurchase = async (userId) => {
	const dbResult = await db.transaction(async (transaction) => {
		// Gatekeeper: lock user row until transaction is completed
		const [user] = await transaction
			.select()
			.from(bl_user)
			.where(eq(bl_user.user_id, userId))
			.for("update");

		if (!user) {
			throw new Error("User not found");
		}

		// Get lastPurchase and dbNow Date objects for validation.
		// lastPurchase is null if there are no purchases.
		const [stats] = await transaction
			.select({
				totalCorns: sql`count(*)`.mapWith(Number),
				lastPurchase: sql`max(${bl_corn.created_at})`.mapWith(
					bl_corn.created_at,
				),
				dbNow: sql`now()`.mapWith(bl_corn.created_at),
			})
			.from(bl_corn)
			.where(eq(bl_corn.user_id, userId));

		if (!stats) {
			throw new Error("Purchase history not available");
		}
		const { totalCorns, lastPurchase, dbNow } = stats;
		const timeLeft = getTimeLeft(dbNow, lastPurchase);

		if (timeLeft) {
			// Too fast, user should wait more
			throw new RateLimitError(timeLeft);
		}

		// Add new purchase
		await transaction.insert(bl_corn).values({ user_id: userId });

		return {
			// Safe to add from value as gatekeeper assures this is atomic
			totalCorns: totalCorns + 1,
			timeLeft: Math.ceil(PURCHASE_RATE_TIME / 1000),
		};
	});

	return dbResult;
};

// --- Helpers

const getTimeLeft = (dbNow, lastPurchase) => {
	if (!lastPurchase) {
		// no purchases, 0 to allow new purchase
		return 0;
	}
	const diffMilliseconds = dbNow.getTime() - lastPurchase.getTime();
	return diffMilliseconds >= PURCHASE_RATE_TIME
		? 0
		: Math.ceil((PURCHASE_RATE_TIME - diffMilliseconds) / 1000);
};

export default { getCornPurchaseTotal, putCornPurchase };
