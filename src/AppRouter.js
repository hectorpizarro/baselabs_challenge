import { DashboardModel } from "./models/DashboardModel.js";
import { LoginPageModel } from "./models/LoginPageModel.js";
import { DashboardPageView } from "./views/DashboardPageView.js";
import { LoginPageView } from "./views/LoginPageView.js";

/**
 * Router, handles Login and Dashboard views.
 */
const AppRouter = Backbone.Router.extend({
	/**
	 * App routes.
	 */
	routes: {
		"": "showLogin",
		dashboard: "showDashboard",
	},

	// Backbone calls execute before every route callback

	/**
	 * Backbone function override, verifies if user is authenticated
	 * before allowing the route to complete.
	 * @param {function} callback - callback function
	 * @param {object} args - callback arguments
	 * @param {string} name - called function
	 * @returns boolean - false to stop original routing
	 */
	execute: function (callback, args, name) {
		const isAuthenticated = !!sessionStorage.getItem("sessionId");

		// Redirect to login page if not authenticated
		if (!isAuthenticated && name !== "showLogin") {
			this.navigate("", { trigger: true });
			return false; // Prevents the original route from running
		}

		// Redirect to dashboard if already authenticated
		if (isAuthenticated && name === "showLogin") {
			this.navigate("dashboard", { trigger: true });
			return false;
		}

		if (callback) {
			callback.apply(this, args);
		}
	},

	/**
	 * Routes to login page. Calls swapView() for cleanup before view switch.
	 */
	showLogin: function () {
		const loginModel = new LoginPageModel();
		const view = new LoginPageView(loginModel);
		this.swapView(view);
	},

	/**
	 * Routes to dashboard page. Calls swapView() for cleanup before view switch.
	 */
	showDashboard: function () {
		const dashboardModel = new DashboardModel();
		const view = new DashboardPageView(dashboardModel);
		this.swapView(view);
	},

	/**
	 * Executes BaseView close() to cleanup memory
	 * @param {object} newView - View instance
	 */
	swapView: function (newView) {
		if (this.currentView) {
			this.currentView.close(); // Clean up the old view
		}

		this.currentView = newView;
		$("#mainAppContainer").html(this.currentView.render().el);
	},
});

export { AppRouter };
