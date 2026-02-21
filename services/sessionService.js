import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { bl_user } from "../db/schema.js";
import { supabase } from "../db/supabase.js";

const postSession = async (email, password) => {
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) {
		return { sessionData: null, error };
	}

	// Successful authentication, load user profile
	const userProfile = await db
		.select()
		.from(bl_user)
		.where(eq(bl_user.user_id, data.user.id))
		.limit(1);

	return {
		sessionData: {
			sessionId: data.session.access_token,
			fullname: userProfile[0].fullname,
		},
		error: null,
	};

	// 3. Send both back to Backbone
	// res.json({
	// 	message: "Logged in",
	// 	session: data.session, // Contains the access_token
	// 	user: userProfile[0], // Contains fullname and total_purchases
	// });

	// return {
	// 	sessionId: MOCK_SESSION.sessionId,
	// 	fullname: "John Doe",
	// };
};

export default { postSession };

/*
  try {
    const session = await someDbCall();
    res.json(session);
  } catch (err) {
    next(err); // forwards to error middleware
  }
*/
