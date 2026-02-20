import { DashboardModel } from "./models/DashboardModel.js";
import { LoginPageModel } from "./models/LoginPageModel.js";
import { DashboardPageView } from "./views/DashboardPageView.js";
import { LoginPageView } from "./views/LoginPageView.js";

const AppRouter = Backbone.Router.extend({
	routes: {
		"": "showLogin",
		dashboard: "showDashboard",
	},

	// Backbone calls execute before every route callback
	execute: function (callback, args, name) {
		const isAuthenticated = !!sessionStorage.getItem("sessionId");

		// If the user isn't logged in and isn't already on the login page
		if (!isAuthenticated && name !== "showLogin") {
			this.navigate("", { trigger: true });
			return false; // Prevents the original route from running
		}

		// If logged in and trying to go to login page, redirect to dashboard
		if (isAuthenticated && name === "showLogin") {
			this.navigate("dashboard", { trigger: true });
			return false;
		}

		if (callback) {
			callback.apply(this, args);
		}
	},

	showLogin: function () {
		const loginModel = new LoginPageModel();
		const view = new LoginPageView(loginModel);
		this.swapView(view);
	},

	showDashboard: function () {
		const dashboardModel = new DashboardModel();
		const view = new DashboardPageView(dashboardModel);
		this.swapView(view);
	},

	// The helper function that prevents memory leaks
	swapView: function (newView) {
		if (this.currentView) {
			this.currentView.close(); // Clean up the old view
		}

		this.currentView = newView;
		$("#mainAppContainer").html(this.currentView.render().el);
	},
});

export { AppRouter };
