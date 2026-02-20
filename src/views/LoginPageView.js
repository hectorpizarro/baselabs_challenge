import _ from "underscore";
import { headerEvent } from "../events/headerEvent.js";
import { SessionModel } from "../models/SessionModel.js";
import { setSessionHeader } from "../setSessionHeader.js";
import templateHtml from "../templates/login.html";
import { BaseView } from "./BaseView.js";

const compiled = _.template(templateHtml);

const LoginPageView = BaseView.extend({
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
		const html = compiled({});
		this.$el.html(html);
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
			headerEvent.trigger("error", { message: errorForm });
		}

		return this;
	},

	handleSubmit: function (event) {
		event.preventDefault();

		const username = this.$("[data-field='username']").val();
		const password = this.$("[data-field='password']").val();
		if (!this.model.submitForm(username, password)) {
			this.render();
			return;
		}
		const sessionModel = new SessionModel();
		sessionModel.save(
			{ username, password },
			{
				context: this,
				success: function (model, _) {
					const sessionId = model.get("sessionId");
					const fullname = model.get("fullname");
					sessionStorage.setItem("sessionId", sessionId);
					sessionStorage.setItem("fullname", fullname);

					setSessionHeader(sessionId);

					Backbone.history.navigate("dashboard", { trigger: true });
				},
				error: function (_, xhr) {
					const errorData = xhr.responseJSON;
					headerEvent.trigger("error", {
						message: errorData.message || "Invalid login",
					});
				},
			},
		);
	},
});

export { LoginPageView };
