const DashboardModel = Backbone.Model.extend({
	// url: "/api/session",
	defaults: {
		fullname: sessionStorage.getItem("fullname"),
		totalCorns: 0,
	},
});

export { DashboardModel };
