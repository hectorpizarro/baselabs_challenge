const BaseView = Backbone.View.extend({
	// clean up function to execute when view is about to be removed.
	close: function () {
		this.remove();
		this.unbind();
		if (this.onClose) {
			this.onClose();
		}
	},

	// Mark field label, input and error with error
	setFieldError: function (fieldId, errorMessage) {
		this.$(`[data-label='${fieldId}']`).addClass("text-red-500");
		this.$(`[data-field='${fieldId}']`)
			.removeClass("border-stone-400")
			.addClass("text-red-500 border-red-500")
			.attr("aria-invalid", "true");
		this.$(`[data-error='${fieldId}']`)
			.text(errorMessage)
			.removeClass("hidden")
			.attr("aria-hidden", "false");
	},

	setGlobalError: function (errorMessage) {
		this.$("[data-error='form-error']")
			.text(errorMessage)
			.removeClass("hidden")
			.attr("aria-hidden", "false");
	},

	//TODO DRY
	clearFieldError: function (event) {
		const fieldId = event.currentTarget.id;

		this.$(`[data-label='${fieldId}']`).removeClass("text-red-500");
		this.$(`[data-field='${fieldId}']`)
			.removeClass("text-red-500 border-red-500")
			.addClass("border-stone-400")
			.attr("aria-invalid", "false");
		this.$(`[data-error='${fieldId}']`)
			.addClass("hidden")
			.empty()
			.attr("aria-hidden", "true");
	},

	// Generic form reset function
	clearForm: function () {
		const $form = this.$("form");

		if ($form.length !== 1) {
			return;
		}

		$form[0].reset();

		this.$("[data-label]").removeClass("text-red-500");

		this.$("[data-field]")
			.removeClass("text-red-500 border-red-500")
			.addClass("border-stone-400")
			.attr("aria-invalid", "false");

		this.$("[data-error]")
			.addClass("hidden")
			.empty()
			.attr("aria-hidden", "true");
	},
});

export { BaseView };
