import { BaseView } from "../BaseView.js";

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
		const sessionId = this.model.submitForm(username, password);
		if (sessionId) {
			console.log("change route with sessionId");
			return;
		}
	},

	onClose: function () {
		this.model.destroy();
	},
});

export { LoginPageView };
