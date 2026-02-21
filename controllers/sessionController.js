import sessionService from "../services/sessionService.js";

const createSession = async (request, response) => {
	const { username, password } = request.body;

	try {
		const { sessionData, error } = await sessionService.postSession(
			username,
			password,
		);

		if (error) {
			response.status(401).json({ error: error.message });
		} else {
			response.status(200).json(sessionData);
		}
	} catch (error) {
		// DB or network error
		response.status(500).json({ error: error.message });
	}
};

export default { createSession };
