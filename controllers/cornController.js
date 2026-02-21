import { RateLimitError } from "../errors/RateLimitError.js";
import { debug } from "../lib/debug.js";
import cornService from "../services/cornService.js";

const getTotalCorns = async (request, response) => {
	try {
		const { totalCorns, timeLeft } = await cornService.getCornPurchaseTotal(
			request.user.user_id,
		);
		response.status(200).json({ totalCorns, timeLeft });
	} catch (error) {
		debug("B1", error);
		// DB or network error
		response.status(500).json({ error: error.message });
	}
};

const purchaseCorn = async (request, response) => {
	try {
		const { totalCorns, timeLeft } = await cornService.putCornPurchase(
			request.user.user_id,
		);
		response.status(200).json({ totalCorns, timeLeft });
	} catch (error) {
		debug("B2", error);

		if (error instanceof RateLimitError) {
			return response.status(429).json({
				error: "Too many purchase requests, please buy a corn per minute.",
				timeLeft: error.timeLeft,
			});
		}
		response.status(500).json({ error: "Internal Server Error" });
	}
};

export default { getTotalCorns, purchaseCorn };
