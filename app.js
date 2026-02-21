import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import logger from "morgan";
import { debug } from "./lib/debug.js";
import apiRouter from "./routes/api.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

if (process.env.NODE_ENV === "production") {
	app.use(logger("combined"));
} else {
	app.use(logger("dev"));
}

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// servers /public files statically
app.use(express.static(path.join(__dirname, "public")));

app.use("/api", apiRouter);

// Catch non API routes and serve index.html
app.get("*", (req, res) => {
	res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 404 handler
app.use((request, response, next) => {
	const error = new Error("Resource Not Found");
	error.statusCode = 404;
	next(error);
});

// Error Handler
app.use((error, request, response, next) => {
	debug("DEBUG ERROR:", error);
	// Return a 500 if no HTTP status defined
	const statusCode = error.statusCode || 500;

	/*
	In production all 5xx errors would be logged to an external service
	here, like Sentry.
	*/

	// Return generic message if no message defined
	const jsonResponse = {
		error: error.message || "Internal Server Error",
	};

	if (statusCode === 429) {
		// RateLimitError detected, return time left in seconds
		jsonResponse.timeLeft = error.timeLeft;
		response.set("Retry-After", error.timeLeft);
	}

	// log errors in development
	if (process.env.NODE_ENV !== "production") {
		console.error("DEBUG ERROR:", error);
		jsonResponse.stack = error.stack;
	}

	response.status(statusCode).json(jsonResponse);
});

export default app;
