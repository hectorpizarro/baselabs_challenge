import { MOCK_SESSION, RATE_LIMIT_ERROR } from "./constants.js";

const getCornPurchaseTotal = (sessionId) => {
	// TODO pull sessionID from header
	// TODO pull total from db

	return MOCK_SESSION;
};

const putCornPurchase = (sessionId) => {
	// TODO validate session, get last purchase timestamp
	// return error if under 1 min
	const now = Date.now();

	if (now - MOCK_SESSION.lastTimestamp < PURCHASE_RATE) {
		throw new Error(RATE_LIMIT_ERROR);
	}

	MOCK_SESSION.total = MOCK_SESSION.total + 1;
	MOCK_SESSION.lastTimestamp = now.toString();

	return MOCK_SESSION;
};

export default { getCornPurchaseTotal, putCornPurchase };
