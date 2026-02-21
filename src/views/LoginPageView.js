import _ from "underscore";
import { headerEvent } from "../events/headerEvent.js";
import { SessionModel } from "../models/SessionModel.js";
import { setSessionHeader } from "../setSessionHeader.js";
import templateHtml from "../templates/login.html";
import { BaseView } from "./BaseView.js";

// Underscore template
const compiled = _.template(templateHtml);

const LoginPageView = BaseView.extend({
	/**
	 * View initialization function. Calls render() when model is updated.
	 * @param {object} model - LoginPageModel instance
	 */
	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);

		// used to abort model Ajax requests
		this.abortController = new AbortController();
	},

	/**
	 * View events
	 */
	events: {
		"input input": "clearFieldError",
		"click [data-reset='form__reset']": "handleReset",
		submit: "handleSubmit",
	},

	/**
	 * View render. Clears form fields highlight styles, apply highlight to
	 * those fields with errors.
	 * @returns View object, required for chaining
	 */
	render: function () {
		const modelData = this.model.toJSON();
		const html = compiled(modelData);
		this.$el.html(html);
		this.clearForm();

		if (modelData.error_username) {
			this.setFieldError("username");
		}
		if (modelData.error_password) {
			this.setFieldError("password");
		}
		if (modelData.error_form) {
			headerEvent.trigger("error", { message: modelData.error_form });
		}

		return this;
	},

	/**
	 * Adds highlight styles to field label, input and error message
	 * @param {string} fieldId - field id, a.e.: 'username'
	 */
	setFieldError: function (fieldId) {
		this.$(`[data-label='${fieldId}']`).addClass("text-red-500");
		this.$(`[data-field='${fieldId}']`)
			.removeClass("border-stone-400")
			.addClass("text-red-500 border-red-500")
			.attr("aria-invalid", "true");
		this.$(`[data-error='${fieldId}']`)
			.removeClass("hidden")
			.attr("aria-hidden", "false");
	},

	/**
	 * Removes field error highlight style
	 * @param {object} event - input click event
	 */
	clearFieldError: function (event) {
		const fieldId = event.currentTarget.id.split("__")[1];

		this.$(`[data-label='${fieldId}']`).removeClass("text-red-500");
		this.$(`[data-field='${fieldId}']`)
			.removeClass("text-red-500 border-red-500")
			.addClass("border-stone-400")
			.attr("aria-invalid", "false");
		this.$(`[data-error='${fieldId}']`)
			.addClass("hidden")
			.attr("aria-hidden", "true");
	},

	/**
	 * Removes all form fields error highlight styles.
	 */
	clearForm: function () {
		const $form = this.$("form");

		if ($form.length === 1) {
			$form[0].reset();

			this.$("[data-label]").removeClass("text-red-500");

			this.$("[data-field]")
				.removeClass("text-red-500 border-red-500")
				.addClass("border-stone-400")
				.attr("aria-invalid", "false");

			this.$("[data-error]").addClass("hidden").attr("aria-hidden", "true");
		}
	},

	/**
	 * Executed on Reset button click, clears model to reset view
	 */
	handleReset: function () {
		this.model.resetForm();
	},

	// Adds/removes disable attribute to buttons, toggles loader
	toggleButtons: function (isLoading) {
		if (isLoading) {
			this.$("[data-reset]").prop("disabled", true);
			this.$("[data-submit]").prop("disabled", true);
			this.$(".lds-dual-ring").removeClass("hidden");
		} else {
			this.$("[data-reset]").prop("disabled", false);
			this.$("[data-submit]").prop("disabled", false);
			this.$(".lds-dual-ring").addClass("hidden");
		}
	},

	/**
	 * Executed when form is submitted:
	 *  - Validates form.
	 *  - Exec save() to trigger model for POST request.
	 *  - On error shows error toast.
	 *  - On success sets session, full name on sessionStorage, redirects to dashboard.
	 * @param {object} event - form submit event
	 */
	handleSubmit: function (event) {
		event.preventDefault();

		const username = this.$("[data-field='username']").val();
		const password = this.$("[data-field='password']").val();

		if (this.model.validateForm(username, password)) {
			// data is valid, send API request to log in
			const sessionModel = new SessionModel();
			// show loading spinner
			this.toggleButtons(true);
			// send API request to log in
			sessionModel.save(
				{ username, password },
				{
					context: this,
					signal: this.abortController.signal,
					success: function (model, _) {
						this.toggleButtons(false);

						const sessionId = model.get("sessionId");
						const fullname = model.get("fullname");

						// Use sessionStorage for demo purposes
						sessionStorage.setItem("sessionId", sessionId);
						sessionStorage.setItem("fullname", fullname);

						setSessionHeader(sessionId);
						headerEvent.trigger("showLogoutButton");

						Backbone.history.navigate("dashboard", { trigger: true });
					},
					error: function (_, response) {
						this.toggleButtons(false);

						const errorData = response.responseJSON || {
							error: "Unknown error",
						};
						headerEvent.trigger("error", {
							message: errorData.error || "Invalid login",
						});
					},
				},
			);
		}
	},
});

export { LoginPageView };
