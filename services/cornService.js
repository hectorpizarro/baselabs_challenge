import { MOCK_SESSION, PURCHASE_RATE, RATE_LIMIT_ERROR } from "./constants.js";

const getTimeLeft = (lastTimestamp) => {
	if (lastTimestamp === 0) {
		return 0;
	}
	const timestamp = Date.now();
	const diffSeconds = timestamp - lastTimestamp;
	return diffSeconds >= PURCHASE_RATE
		? 0
		: Math.ceil((PURCHASE_RATE - diffSeconds) / 1000);
};

const getCornPurchaseTotal = (sessionId) => {
	// Should use sessionId to get data from DB.
	console.log("sessionId", sessionId);
	const { total, lastTimestamp } = MOCK_SESSION;
	const timeLeft = getTimeLeft(lastTimestamp);

	return { totalCorns: total, timeLeft };
};

const putCornPurchase = (sessionId) => {
	// Should use sessionId to get data from DB.
	console.log("sessionId", sessionId);
	const { total, lastTimestamp } = MOCK_SESSION;
	const timeLeft = getTimeLeft(lastTimestamp);

	if (timeLeft > 0) {
		throw new Error(RATE_LIMIT_ERROR);
	}

	const now = Date.now();
	MOCK_SESSION.total = total + 1;
	MOCK_SESSION.lastTimestamp = now;

	return { totalCorns: MOCK_SESSION.total, timeLeft: getTimeLeft(now) };
};

export default { getCornPurchaseTotal, putCornPurchase };
