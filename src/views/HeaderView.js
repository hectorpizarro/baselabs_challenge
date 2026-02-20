import { headerEvent } from "../events/headerEvent";

const HeaderView = Backbone.View.extend({
	el: "#headerContainer",

	events: {
		"click [data-logout]": "handleLogout",
		"click [data-errorButton]": "handleCloseError",
	},

	initialize: function () {
		this.listenTo(headerEvent, "error", this.showError);
		this.listenTo(headerEvent, "login", this.render);
		this.render();
	},

	render: function () {
		const sessionId = sessionStorage.getItem("sessionId");
		if (sessionId) {
			this.$("[data-logout]").removeClass("hidden");
		} else {
			this.$("[data-logout]").addClass("hidden");
		}
	},

	handleLogout: function () {
		sessionStorage.removeItem("sessionId");
		sessionStorage.removeItem("fullname");
		this.render();
		Backbone.history.navigate("", { trigger: true });
	},

	handleCloseError: function () {
		this.$("[data-toast]").removeClass("right-12").addClass("right-[-100%]");
	},

	showError: function (event) {
		this.$("[data-toast]").removeClass("right-[-100%]").addClass("right-12");
		this.$("[data-toast] p").text(event.message);
	},
});

export { HeaderView };
