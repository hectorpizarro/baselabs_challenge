const authenticate = (request, response, next) => {
	const authHeader = request.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return response.status(401).json({ message: "Please login" });
	}

	const sessionId = authHeader.split(" ")[1];
	if (!sessionId) {
		return response
			.status(401)
			.json({ message: "Session expired, please login" });
	}

	request.sessionId = sessionId;

	next(); // Move to the actual route handler
};

export { authenticate };
