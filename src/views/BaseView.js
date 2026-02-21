import { headerEvent } from "../events/headerEvent.js";

/**
 * Base view extended by page views. Handles close() to free memory.
 */
const BaseView = Backbone.View.extend({
	/**
	 * Clean up function to execute when view is about to be removed.
	 */
	close: function () {
		this.remove();
		this.unbind();
		if (this.onClose) {
			this.onClose();
		}
	},

	/**
	 * Used as API error callback on protected views
	 * @param {object} model - View model
	 * @param {object} response - xHR response
	 * @param {object} options - options
	 */
	onProtectedError: function (_, response, __) {
		const httpStatus = response.status;
		if (httpStatus === 401) {
			headerEvent.trigger("error", {
				message: "Invalid session, please login",
			});
			headerEvent.trigger("logout");
		} else {
			const errorData = response.responseJSON;
			headerEvent.trigger("error", {
				message: errorData.error || "Unknown error",
			});
		}
	},
});

export { BaseView };
