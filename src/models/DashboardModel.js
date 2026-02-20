const DashboardModel = Backbone.Model.extend({
	url: "/api/corn",
	defaults: {
		fullname: sessionStorage.getItem("fullname"),
		totalCorns: 0,
		timeLeft: 0,
	},
	parse: function (response) {
		return {
			totalCorns: response.totalCorns,
			timeLeft: response.timeLeft,
		};
	},
});

export { DashboardModel };
