import { LoginPageModel } from "./models/LoginPageModel.js";
import { DashboardPageView } from "./views/DashboardPageView.js";
import { LoginPageView } from "./views/LoginPageView.js";

const AppRouter = Backbone.Router.extend({
	routes: {
		"": "showLogin",
		dashboard: "showDashboard",
	},

	showLogin: function () {
		const sessionModel = new LoginPageModel();
		const view = new LoginPageView(sessionModel);
		this.swapView(view);
	},

	showDashboard: function () {
		const view = new DashboardPageView();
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
