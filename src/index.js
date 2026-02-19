import { AppRouter } from "./AppRouter.js";

$(() => {
	// 1. Setup the router
	window.app = {
		router: new AppRouter(),
	};

	Backbone.history.start({ root: "/" });
});
