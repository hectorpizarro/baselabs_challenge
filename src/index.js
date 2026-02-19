import { AppRouter } from "./AppRouter.js";

console.log("Backbone is ready", Backbone);

$(() => {
	// 1. Setup the router
	window.app = {
		router: new AppRouter(),
		models: {},
	};

	Backbone.history.start({ root: "/" });
});
