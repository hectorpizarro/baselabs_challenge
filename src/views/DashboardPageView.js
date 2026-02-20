import _ from "underscore";
import { headerEvent } from "../events/headerEvent.js";
import templateHtml from "../templates/dashboard.html";
import { BaseView } from "./BaseView.js";

const compiled = _.template(templateHtml);

const DashboardPageView = BaseView.extend({
	timeLeftTimeoutId: 0,

	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);
		this.model.fetch({
			error: () => {
				headerEvent.trigger("error", {
					message: "Error loading data, please reload",
				});
			},
		});
	},

	events: {
		"click [data-button='purchaseButton']": "handlePurchase",
	},

	handlePurchase: function () {
		this.model.save(
			{},
			{
				context: this,
				success: function () {
					// Render again to show next purchase warning
					this.render();
				},
				error: function (_, xhr) {
					const errorData = xhr.responseJSON;
					headerEvent.trigger("error", { message: errorData.message });
				},
			},
		);
	},

	render: function () {
		const timeLeft = this.model.get("timeLeft");
		clearInterval(this.timeLeftTimeoutId);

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
});

export { DashboardPageView };
