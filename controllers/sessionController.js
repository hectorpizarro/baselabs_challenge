import * as Z from "zod";
import { AppError } from "../errors/AppError.js";
import sessionService from "../services/sessionService.js";

/**
 * Zod schema, used for form validation
 */
const LoginSchema = Z.object({
	username: Z.email("Invalid username"),
	password: Z.string().min(3, "Password must be at least 3 characters"),
});

/**
 * Handles POST request for login, returns in response:
 *   { sessionId: string; fullname: string; }
 *
 * @param {object} request - Request object
 * @param {object} response - Response object
 * @param {function} next - Next function
 */
const createSession = async (request, response, next) => {
	// POST request should send username, password
	const result = LoginSchema.safeParse({
		username: request.body?.username,
		password: request.body?.password,
	});

	try {
		if (!result.success) {
			throw new AppError("Invalid credentials", 400);
		}

		// POST request in service to create Supabase auth session
		const { sessionData, error } = await sessionService.postSession(
			result.data.username,
			result.data.password,
		);

		if (error) {
			// Response auth error on any db error
			response.status(401).json({ error: error.message });
		} else {
			// Return sessionData in response on success
			response.status(200).json(sessionData);
		}
	} catch (error) {
		next(error);
	}
};

export default { createSession };
