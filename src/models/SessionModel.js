/**
 * Authentication model, used to POST credentials and get session data
 */
const SessionModel = Backbone.Model.extend({
	/**
	 * API endpoint, receives POST requests
	 */
	url: "/api/session",

	/**
	 * Model attributes
	 */
	defaults: {
		username: "",
		password: "",
		sessionId: null,
		fullname: "",
	},

	/**
	 * Parses API response and updates model attributes
	 * @param {object} response - API JSON response
	 * @returns object - a partial object for this model attributes
	 */
	parse: function (response) {
		return {
			sessionId: response.sessionId,
			fullname: response.fullname,
		};
	},
});

export { SessionModel };
