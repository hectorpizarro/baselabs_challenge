import sessionService from "../services/sessionService.js";

/**
 * Handles POST request for login, returns in response:
 *   { sessionId: string; fullname: string; }
 *
 * @param {object} request - Request object
 * @param {object} response - Response object
 */
const createSession = async (request, response) => {
	// POST request should send username, password
	const { username, password } = request.body;

	try {
		// POST request in service to create Supabase auth session
		const { sessionData, error } = await sessionService.postSession(
			username,
			password,
		);

		if (error) {
			// Response auth error on any db error
			response.status(401).json({ error: error.message });
		} else {
			// Return sessionData in response on success
			response.status(200).json(sessionData);
		}
	} catch (error) {
		// DB or network error
		response.status(500).json({ error: error.message });
	}
};

export default { createSession };
