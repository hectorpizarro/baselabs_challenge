import { ERRORS } from "../services/constants.js";
import cornService from "../services/cornService.js";

const getTotalCorns = (request, response) => {
	const { sessionId } = request;
	const { totalCorns, lastTimestamp } =
		cornService.getCornPurchaseTotal(sessionId);

	response.status(200).json({ totalCorns, lastTimestamp });
};

const purchaseCorn = (request, response) => {
	const { sessionId } = request;

	try {
		const { totalCorns, lastTimestamp } =
			cornService.putCornPurchase(sessionId);
		response.status(200).json({ totalCorns, lastTimestamp });
	} catch (error) {
		if (ERRORS[error.message]) {
			const { status, message } = ERRORS[error.message];
			response.status(status).json({ message });
		} else {
			response.status(500).json({ message: error.message });
		}
	}
};

export default { getTotalCorns, purchaseCorn };
