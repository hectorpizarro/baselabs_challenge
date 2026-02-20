export const MOCK_SESSION = {
	sessionId: "foobar_123",
	total: 0,
	lastTimestamp: 0,
};

// Time limit between purchases per client, expressed in seconds
export const PURCHASE_RATE = 60 * 1000;

export const RATE_LIMIT_ERROR = "RATE_LIMIT_ERROR";

export const ERRORS = {
	[RATE_LIMIT_ERROR]: {
		status: 429,
		message: "Too many purchase requests, please buy a corn per minute.",
	},
};
