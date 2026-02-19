import { MOCK_SESSION } from "./constants.js";

const postSession = (username, password) => {
	return {
		sessionId: MOCK_SESSION.sessionId,
		fullname: "John Doe",
	};
};

export default { postSession };
