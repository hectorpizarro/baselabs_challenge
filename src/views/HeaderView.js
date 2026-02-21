import { headerEvent } from "../events/headerEvent.js";

/**
 * Stand alone view, used for header management:
 *   - Toggles Logout button.
 *   - Shows error toast.
 */
const HeaderView = Backbone.View.extend({
	/**
	 * Element id, already visible in main html
	 */
	el: "#headerContainer",

	/**
	 * Events
	 */
	events: {
		"click [data-logout]": "handleLogout",
		"click [data-errorButton]": "handleCloseError",
	},

	/**
	 * Initialization function. Listen to global event 'headerEvent'
	 * to show error toast or toggle Logout button.
	 */
	initialize: function () {
		this.listenTo(headerEvent, "error", this.showError);
		this.listenTo(headerEvent, "showLogoutButton", this.showLogout);
		this.listenTo(headerEvent, "logout", this.handleLogout);
		this.render();
	},

	/**
	 * Render function, toggles Logout visibility.
	 */
	render: function () {
		const sessionId = sessionStorage.getItem("sessionId");
		if (sessionId) {
			this.$("[data-logout]").removeClass("hidden");
		} else {
			this.$("[data-logout]").addClass("hidden");
		}
	},

	/**
	 * Executed when Logout button is clicked.
	 * Deletes session from sessionStorage, calls render() to hide button and
	 * moves route to / )login page).
	 */
	handleLogout: function () {
		// Remove data from sessionStorage
		sessionStorage.removeItem("sessionId");
		sessionStorage.removeItem("fullname");

		// Remove session header from jQuery ajax setup
		$.ajaxSetup({ beforeSend: null });

		// Render again to hide logout button
		this.render();

		// Redirect to login
		Backbone.history.navigate("", { trigger: true });
	},

	/**
	 * Executed when error toast is clicked, hides toast.
	 */
	handleCloseError: function () {
		this.$("[data-toast]").removeClass("right-12").addClass("right-[-100%]");
	},

	/**
	 * Executed when headerEvent 'error' is triggered, shows error toast.
	 * (Demo note: For production version error toast should stop floating on mobile.)
	 * @param {object} event - headerEvent Event, includes message attribute.
	 */
	showError: function (event) {
		this.$("[data-toast]").removeClass("right-[-100%]").addClass("right-12");
		this.$("[data-toast] p").text(event.message);
	},

	showLogout: function () {
		console.log("showLogout");
		this.$("[data-logout]").removeClass("hidden");
	},
});

export { HeaderView };
