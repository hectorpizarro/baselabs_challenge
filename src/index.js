import { AppRouter } from "./AppRouter.js";
import { setSessionHeader } from "./setSessionHeader.js";
import { HeaderView } from "./views/HeaderView.js";

$(() => {
	const sessionId = sessionStorage.getItem("sessionId");
	if (sessionId) {
		setSessionHeader(sessionId);
	}

	// 1. Setup the router
	window.app = {
		router: new AppRouter(),
	};

	// Create the header view
	new HeaderView();

	Backbone.history.start({ root: "/" });
});
