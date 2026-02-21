import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_user } from "../db/schema.js";
import { supabase } from "../db/supabase.js";

/**
 * Process a login flow:
 *   - Authentication using Supabase auth feature.
 *   - If auth successful load user profile from db.
 * @param {string} email - login email
 * @param {string} password - login password
 * @returns object - { sessionData, error }
 */
const postSession = async (email, password) => {
	// Query Supabase auth table for authentication
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) {
		// Invalid username/password or network error
		return { sessionData: null, error };
	}

	// Successful authentication, load user profile
	const userProfile = await db
		.select()
		.from(bl_user)
		.where(eq(bl_user.user_id, data.user.id))
		.limit(1);

	if (!userProfile || !userProfile[0]) {
		// Critical error, profile table is not in sync with Supabase auth table
		throw new Error("Critical sync error");
	}

	return {
		sessionData: {
			sessionId: data.session.access_token,
			fullname: userProfile[0].fullname,
		},
		error: null,
	};
};

export default { postSession };
