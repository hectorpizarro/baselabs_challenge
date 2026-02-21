import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_user } from "../db/schema.js";
import { supabase } from "../db/supabase.js";
import { AppError } from "../errors/AppError.js";

/**
 * Authenticates a request
 * @param {object} request - Request object
 * @param {object} response - Response object
 * @param {function} next - Next function
 */
const authenticate = async (request, response, next) => {
	// Find session token in 'Authorization' header
	const authHeader = request.headers.authorization;

	try {
		if (!authHeader || !authHeader.startsWith("Bearer ")) {
			// No header or invalid header content
			throw new AppError("Invalid token", 401);
		}

		// Session token
		const token = authHeader.split(" ")[1];

		// get user data from Supabase auth table
		const {
			data: { user },
			error,
		} = await supabase.auth.getUser(token);

		if (error || !user) {
			// Session invalid
			throw new AppError("Invalid token", 401);
		}

		// get user profile from db table
		const profile = await db
			.select()
			.from(bl_user)
			.where(eq(bl_user.user_id, user.id))
			.limit(1);

		if (!profile || !profile[0]) {
			// Critical error, bl_user is not in sync with Supabase auth table
			// Sync is out of scope for this demo
			throw new AppError("Invalid user", 401);
		}

		// Add found user to request object
		request.user = profile[0];

		// Continue routing, now with user data added
		next();
	} catch (error) {
		next(error);
	}
};

export { authenticate };
