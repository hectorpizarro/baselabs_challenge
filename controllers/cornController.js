import { ERRORS } from "../services/constants.js";
import cornService from "../services/cornService.js";

const getTotalCorns = (req, res) => {
	const { sessionId } = req.params;
	const total = cornService.getCornPurchaseTotal(sessionId);

	res.status(200).json({ total });
};

const purchaseCorn = (req, res) => {
	const { sessionId } = req.params;

	try {
		const total = cornService.putCornPurchase(sessionId);
		res.status(200).json({ total });
	} catch (error) {
		if (ERRORS[error.message]) {
			const { status, message } = ERRORS[error.message];
			res.status(status).json({ message });
		} else {
			res.status(500).json({ message: error.message });
		}
	}
};

export default { getTotalCorns, purchaseCorn };
