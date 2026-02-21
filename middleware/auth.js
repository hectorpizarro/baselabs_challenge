import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_user } from "../db/schema.js";
import { supabase } from "../db/supabase.js";
import { debug } from "../lib/debug.js";

const authenticate = async (request, response, next) => {
	// Find session token in 'Authorization' header
	const authHeader = request.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		// No header or invalid header content
		return response.status(401).json({ message: "Please login" });
	}

	// Session token
	const token = authHeader.split(" ")[1];

	try {
		// get user data from Supabase auth table
		const {
			data: { user },
			error,
		} = await supabase.auth.getUser(token);

		if (error || !user) {
			// Session invalid
			throw new Error("Invalid token");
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
			throw new Error("Invalid user");
		}

		// Add found user to request object
		request.user = profile[0];

		// Continue routing, now with user data added
		next();
	} catch (error) {
		debug("DB error", error);
		response.status(401).json({ error: "Unauthorized" });
	}
};

export { authenticate };
