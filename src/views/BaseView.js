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
});

export { BaseView };
