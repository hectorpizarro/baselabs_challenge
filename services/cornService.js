import { MOCK_SESSION, PURCHASE_RATE, RATE_LIMIT_ERROR } from "./constants.js";

const getCornPurchaseTotal = (sessionId) => {
	// Should use sessionId to get data from DB.
	console.log("sessionId", sessionId);
	const { total, lastTimestamp } = MOCK_SESSION;
	return { totalCorns: total, lastTimestamp };
};

const putCornPurchase = (sessionId) => {
	// Should use sessionId to get data from DB.
	console.log("sessionId", sessionId);
	const now = Date.now();

	if (now - MOCK_SESSION.lastTimestamp < PURCHASE_RATE) {
		throw new Error(RATE_LIMIT_ERROR);
	}

	MOCK_SESSION.total = MOCK_SESSION.total + 1;
	MOCK_SESSION.lastTimestamp = now.toString();

	return {
		totalCorns: MOCK_SESSION.total,
		lastTimestamp: MOCK_SESSION.lastTimestamp,
	};
};

export default { getCornPurchaseTotal, putCornPurchase };
