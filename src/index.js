import { AppRouter } from "./AppRouter.js";
import { setSessionHeader } from "./setSessionHeader.js";

$(() => {
	const sessionId = sessionStorage.getItem("sessionId");
	if (sessionId) {
		setSessionHeader(sessionId);
	}

	// 1. Setup the router
	window.app = {
		router: new AppRouter(),
	};

	Backbone.history.start({ root: "/" });
});
