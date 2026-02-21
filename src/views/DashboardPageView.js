import _ from "underscore";
import templateHtml from "../templates/dashboard.html";
import { BaseView } from "./BaseView.js";

// Underscore template
const compiled = _.template(templateHtml);

/**
 * View shows dashboard:
 * - Total purchases.
 * - Button that allows to buy more corn 1 every minute.
 * - Message to warn when app allows to purchase.
 */
const DashboardPageView = BaseView.extend({
	/**
	 * setTimeout id, used to cancel a running timeout
	 */
	timeLeftTimeoutId: 0,

	/**
	 * Initialization function. Executes render() when model is updated.
	 * Loads current user data from backend when this view is mounted.
	 * @param {object} model - DashboardModel instance
	 */
	initialize: function (model) {
		this.model = model;
		this.abortController = new AbortController();
		this.listenTo(this.model, "change", this.render);
		this.model.fetch({
			signal: this.abortController.signal,
			error: this.onProtectedError,
		});
	},

	/**
	 * View events
	 */
	events: {
		"click [data-button='purchaseButton']": "handlePurchase",
	},

	// Adds/removes disable attribute to button, toggles loader
	toggleButton: function (isLoading) {
		if (isLoading) {
			this.$("[data-button]").prop("disabled", true);
			this.$(".lds-dual-ring").removeClass("hidden");
		} else {
			this.$("[data-button]").prop("disabled", false);
			this.$(".lds-dual-ring").addClass("hidden");
		}
	},

	/**
	 * Executed when user clicks the purchase button.
	 */
	handlePurchase: function () {
		this.toggleButton(true);
		this.model.save(
			// Sends full model, for production should replace with ajax
			{},
			{
				context: this,
				signal: this.abortController.signal,
				success: function () {
					this.toggleButton(false);

					// Render again to show next purchase warning
					this.render();
				},
				error: function (model, response) {
					this.toggleButton(false);
					this.onProtectedError(model, response);
				},
			},
		);
	},

	/**
	 * Render function. Handles a timeout to update the message explaining
	 * when would the API allow a new purchase.
	 * @returns this instance for chaining.
	 */
	render: function () {
		const timeLeft = this.model.get("timeLeft");
		clearTimeout(this.timeLeftTimeoutId);

		if (timeLeft > 0) {
			// update purchase warning time
			this.timeLeftTimeoutId = setTimeout(() => {
				this.model.set("timeLeft", timeLeft - 1);
			}, 1000);
		}

		const html = compiled({
			fullname: this.model.get("fullname") || "User",
			totalCorns: this.model.get("totalCorns"),
			timeLeft,
		});

		this.$el.html(html);

		return this;
	},

	// called in BaseView to clear memory
	onClose: function () {
		clearTimeout(this.timeLeftTimeoutId);
	},
});

export { DashboardPageView };
