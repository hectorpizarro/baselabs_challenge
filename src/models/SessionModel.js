const SessionModel = Backbone.Model.extend({
	url: "/api/session",
	defaults: {
		username: "",
		password: "",
		sessionId: null,
		fullname: "",
	},

	parse: function (response) {
		return {
			sessionId: response.sessionId,
			fullname: response.fullname,
		};
	},
});

export { SessionModel };
