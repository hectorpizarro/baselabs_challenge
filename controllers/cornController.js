import { RateLimitError } from "../errors/RateLimitError.js";
import { debug } from "../lib/debug.js";
import cornService from "../services/cornService.js";

/**
 * Handles GET request to get total corns purchased, time left to be able to
 * purchase more (in seconds). Response:
 *   { totalCorns: number, timeLeft: number }
 * @param {object} request - Request object
 * @param {object} response - Response object
 */
const getTotalCorns = async (request, response) => {
	try {
		// GET request in service to get data
		const { totalCorns, timeLeft } = await cornService.getCornPurchaseTotal(
			request.user.user_id,
		);
		response.status(200).json({ totalCorns, timeLeft });
	} catch (error) {
		debug("getTotalCorns error", error);
		// DB or network error
		response.status(500).json({ error: error.message });
	}
};

/**
 * Handles POST request to buy one corn. Verify if purchase is too fast,
 * returns:
 *   { totalCorns, timeLeft }
 * @param {object} request - Request object
 * @param {object} response - Response object
 */
const purchaseCorn = async (request, response) => {
	try {
		// Send a transaction in service to validate and apply new purchase
		const { totalCorns, timeLeft } = await cornService.putCornPurchase(
			request.user.user_id,
		);
		response.status(200).json({ totalCorns, timeLeft });
	} catch (error) {
		debug("purchaseCorn error", error);

		if (error instanceof RateLimitError) {
			// Custom error, user can't buy a new corn so fast
			return response.status(429).json({
				error: "Too many purchase requests, please buy a corn per minute.",
				timeLeft: error.timeLeft,
			});
		}
		response.status(500).json({ error: "Internal Server Error" });
	}
};

export default { getTotalCorns, purchaseCorn };
