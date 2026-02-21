// Custom error, defines a 'timeLeft' param in seconds
class RateLimitError extends Error {
	constructor(seconds) {
		super("RATE_LIMIT_ERROR");
		this.timeLeft = seconds;
		this.name = "RateLimitError";
	}
}

export { RateLimitError };
