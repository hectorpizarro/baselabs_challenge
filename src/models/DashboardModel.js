/**
 * Dashboard model, gets purchased corns, process new purchases
 */
const DashboardModel = Backbone.Model.extend({
	/**
	 * API url, it receives GET and POST requests
	 */
	url: "/api/corn",

	/**
	 * Model attributes
	 */
	defaults: function () {
		return {
			fullname: sessionStorage.getItem("fullname"),
			totalCorns: 0,
			timeLeft: 0,
		};
	},

	/**
	 * Parses API response and updates model attributes
	 * @param {object} response - API JSON response
	 * @returns object - a partial object for this model attributes
	 */
	parse: function (response) {
		return {
			totalCorns: response.totalCorns,
			timeLeft: response.timeLeft,
		};
	},
});

export { DashboardModel };
