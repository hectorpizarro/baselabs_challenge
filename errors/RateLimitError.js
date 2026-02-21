// Custom error, defines a 'timeLeft' param in seconds
class RateLimitError extends Error {
	constructor(timeLeft) {
		super("Too many purchase requests, please buy a corn per minute.");
		this.timeLeft = timeLeft;
		this.statusCode = 429;
		this.name = "RateLimitError";
	}
}

export { RateLimitError };
