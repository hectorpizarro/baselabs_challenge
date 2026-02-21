import cornService from "../services/cornService.js";

/**
 * Handles GET request to get total corns purchased, time left to be able to
 * purchase more (in seconds). Response:
 *   { totalCorns: number, timeLeft: number }
 * @param {object} request - Request object
 * @param {object} response - Response object
 * @param {function} next - Next function
 */
const getTotalCorns = async (request, response, next) => {
	try {
		// GET request in service to get data
		const { totalCorns, timeLeft } = await cornService.getCornPurchaseTotal(
			request.user.user_id,
		);
		response.status(200).json({ totalCorns, timeLeft });
	} catch (error) {
		next(error);
	}
};

/**
 * Handles POST request to buy one corn. Verify if purchase is too fast,
 * returns:
 *   { totalCorns, timeLeft }
 * @param {object} request - Request object
 * @param {object} response - Response object
 * @param {function} next - Next function
 */
const purchaseCorn = async (request, response, next) => {
	try {
		// Send a transaction in service to validate and apply new purchase
		const { totalCorns, timeLeft } = await cornService.createCornPurchase(
			request.user.user_id,
		);
		response.status(200).json({ totalCorns, timeLeft });
	} catch (error) {
		next(error);
	}
};

export default { getTotalCorns, purchaseCorn };
