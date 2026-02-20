import { AppRouter } from "./AppRouter.js";
import { setSessionHeader } from "./setSessionHeader.js";
import { HeaderView } from "./views/HeaderView.js";

// Starts Backbone app
$(() => {
	// If there is a session available add 'Authorization' header to
	// JQuery ajax setup.
	const sessionId = sessionStorage.getItem("sessionId");
	if (sessionId) {
		setSessionHeader(sessionId);
	}

	// Create the app router in window.app
	window.app = {
		router: new AppRouter(),
	};

	// Create the header view outside app because is global
	new HeaderView();

	// Start route in /
	Backbone.history.start({ root: "/" });
});
