const BaseView = Backbone.View.extend({
	close: function () {
		this.remove();
		this.unbind();
		if (this.onClose) {
			this.onClose();
		}
	},
});

export { BaseView };
