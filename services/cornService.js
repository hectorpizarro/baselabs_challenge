import { eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_corn, bl_user } from "../db/schema.js";
import { RateLimitError } from "../errors/RateLimitError.js";

// Time limit between purchases per client in ms
const PURCHASE_RATE_TIME = 60 * 1000;

/**
 * Queries db to get user total corns purchased, time left in seconds to allow
 * a new purchase.
 * @param {string} userId - User id
 * @returns object - { totalCorns, timeLeft }
 */
const getCornPurchaseTotal = async (userId) => {
	const [stats] = await db
		.select({
			totalCorns: sql`count(*)`.mapWith(Number),
			lastPurchase: sql`max(${bl_corn.created_at})`.mapWith(bl_corn.created_at),
			dbNow: sql`now()`.mapWith(bl_corn.created_at),
		})
		.from(bl_corn)
		.where(eq(bl_corn.user_id, userId));

	if (!stats) {
		// Error in db query
		throw new Error("Purchase history not available");
	}

	const { totalCorns, lastPurchase, dbNow } = stats;
	const timeLeft = getTimeLeft(dbNow, lastPurchase);

	return { totalCorns, timeLeft };
};

/**
 * Queries db in a transaction:
 *   - Locks table to allow only one purchase at a time for this userId.
 *   - Select total purchased corns, last purchase date and now().
 *   - Validates if user can purchase at this moment.
 *   - If valid, inserts new purchase to table.
 * @param {string} userId - User id
 * @returns object - { totalCorns, timeLeft }
 */
const createCornPurchase = async (userId) => {
	// Process all in a single transaction
	const dbResult = await db.transaction(async (transaction) => {
		// Gatekeeper: lock this user row until transaction is completed
		const [user] = await transaction
			.select()
			.from(bl_user)
			.where(eq(bl_user.user_id, userId))
			.for("update");

		if (!user) {
			// Can't lock user, not found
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
			// Critical query error
			throw new Error("Purchase history not available");
		}
		const { totalCorns, lastPurchase, dbNow } = stats;
		const timeLeft = getTimeLeft(dbNow, lastPurchase);

		if (timeLeft) {
			// Too fast, throw error to abort purchase
			throw new RateLimitError(timeLeft);
		}

		// Add new purchase
		await transaction.insert(bl_corn).values({ user_id: userId });

		return {
			// Safe to add from value as transaction+lock assures this is atomic
			totalCorns: totalCorns + 1,

			// time left is the rate limit in seconds
			timeLeft: Math.ceil(PURCHASE_RATE_TIME / 1000),
		};
	});

	return dbResult;
};

// --- Helpers

/**
 * Returns time left in seconds to allow next purchase. Returns
 * 0 if user can purchase now.
 * @param {Date} dbNow - Date object with server now()
 * @param {Date | null} lastPurchase - Date object from last purchase
 */
const getTimeLeft = (dbNow, lastPurchase) => {
	if (!lastPurchase) {
		// no previous purchases, 0 to allow new purchase
		return 0;
	}
	const diffMilliseconds = dbNow.getTime() - lastPurchase.getTime();
	return diffMilliseconds >= PURCHASE_RATE_TIME
		? 0
		: Math.ceil((PURCHASE_RATE_TIME - diffMilliseconds) / 1000);
};

export default { getCornPurchaseTotal, createCornPurchase };
