// Define this at the top of your file
class RateLimitError extends Error {
	constructor(seconds) {
		super("RATE_LIMIT_ERROR");
		this.timeLeft = seconds;
		this.name = "RateLimitError";
	}
}

export { RateLimitError };
