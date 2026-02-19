import sessionService from "../services/sessionService.js";

const createSession = (req, res) => {
	const { username, password } = req.body;
	const sessionData = sessionService.postSession(username, password);

	res.status(200).json(sessionData);
};

export default { createSession };
