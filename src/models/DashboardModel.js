const DashboardModel = Backbone.Model.extend({
	url: "/api/corn",
	defaults: {
		fullname: sessionStorage.getItem("fullname"),
		totalCorns: "-",
		lastTimestamp: "-",
	},
	parse: function (response) {
		return {
			totalCorns: response.totalCorns,
			lastTimestamp: response.lastTimestamp,
		};
	},
});

export { DashboardModel };
