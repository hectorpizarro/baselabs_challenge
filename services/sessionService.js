import { MOCK_SESSION } from "./constants.js";

const postSession = (username, password) => {
	// TODO store new session in DB

	return {
		id: MOCK_SESSION.sessionId,
		fullname: "John Doe",
	};
};

export default { postSession };
