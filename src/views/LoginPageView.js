import { BaseView } from "../BaseView.js";
import { SessionModel } from "../models/SessionModel.js";
import { setSessionHeader } from "../setSessionHeader.js";

const LoginPageView = BaseView.extend({
	el: "#loginContent",

	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);
	},

	events: {
		"input input": "clearFieldError",
		"click [data-reset='form__reset']": "handleReset",
		submit: "handleSubmit",
	},

	handleReset: function () {
		this.model.resetForm();
	},

	render: function () {
		this.clearForm();

		const errorUsername = this.model.get("username");
		const errorPassword = this.model.get("password");
		const errorForm = this.model.get("form");

		if (errorUsername) {
			this.setFieldError("username", errorUsername);
		}
		if (errorPassword) {
			this.setFieldError("password", errorPassword);
		}
		if (errorForm) {
			this.setGlobalError(errorForm);
		}

		return this;
	},

	handleSubmit: function (event) {
		event.preventDefault();

		const username = this.$("[data-field='username']").val();
		const password = this.$("[data-field='password']").val();
		if (!this.model.submitForm(username, password)) {
			return;
		}
		const sessionModel = new SessionModel();
		sessionModel.save(
			{ username, password },
			{
				success: function (model, _) {
					const sessionId = model.get("sessionId");
					const fullname = model.get("fullname");
					sessionStorage.setItem("sessionId", sessionId);
					sessionStorage.setItem("fullname", fullname);

					setSessionHeader(sessionId);

					Backbone.history.navigate("dashboard");
				},
				error: function (_, xhr) {
					const errorData = xhr.responseJSON;
					this.setGlobalError(errorData.message || "Invalid login");
				},
			},
		);
	},

	onClose: function () {
		this.model.destroy();
	},
});

export { LoginPageView };
