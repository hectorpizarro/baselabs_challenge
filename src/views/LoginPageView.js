import { BaseView } from "../BaseView.js";

const LoginPageView = BaseView.extend({
	el: "#formLogin",

	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);
	},

	events: {
		"click #formReset": "handleReset",
		"click #formSubmit": "handleSubmit",
	},

	handleReset: function () {
		this.model.resetForm();
	},

	handleSubmit: function () {
		const username = this.$("#username").val();
		const password = this.$("#password").val();
		this.model.submitForm(username, password);
	},

	onClose: function () {
		this.model.destroy();
	},
});

export { LoginPageView };
