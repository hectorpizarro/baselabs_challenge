// Custom error to support statusCode and message
class AppError extends Error {
	constructor(message, statusCode) {
		super(message);
		this.statusCode = statusCode;
		this.name = "AppError";
	}
}

export { AppError };
