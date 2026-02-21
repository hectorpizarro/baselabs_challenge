import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_user } from "../db/schema.js";
import { supabase } from "../db/supabase.js";

const authenticate = async (request, response, next) => {
	const authHeader = request.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return response.status(401).json({ message: "Please login" });
	}

	const token = authHeader.split(" ")[1];

	try {
		// Ask Supabase: "Is this token valid and who does it belong to?"
		const {
			data: { user },
			error,
		} = await supabase.auth.getUser(token);

		if (error || !user) throw new Error("Invalid token");

		// Find the user in YOUR Drizzle table
		const profile = await db
			.select()
			.from(bl_user)
			.where(eq(bl_user.user_id, user.id))
			.limit(1);

		request.user = profile[0]; // Attach user data to the request
		next();
	} catch (error) {
		console.log("DB error", error);
		response.status(401).json({ error: "Unauthorized" });
	}
};

export { authenticate };
